"use client"

import { useEffect, useState, useRef, useCallback } from "react"
import { useRouter } from "next/navigation"
import type { Locale } from "@/types/locale"
import { getTranslations } from "@/lib/translations"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { 
  ArrowLeft, 
  RefreshCw, 
  Users, 
  Wifi, 
  WifiOff, 
  Volume2, 
  VolumeX, 
  Maximize, 
  Minimize,
  AlertCircle,
  Loader2,
  Play,
  Calendar,
  Clock
} from "lucide-react"
import axiosInstance from "@/lib/axios"

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://22g4e9l7oa.execute-api.eu-west-1.amazonaws.com/dev'

// Interfaces
interface StreamConfig {
  webinarId: number
  playbackUrl: string
  isLive: boolean
  channelArn: string
  webinarTitle: string
  speakerName: string
  startTime?: string
  duration?: number
}

interface Webinar {
  id: number
  title: string
  description: string
  scheduledDateTime: string
  durationMinutes: number
  registrationLink: string
  thumbnailImageUrl: string
  replayAvailable: boolean
  webinarStatus: string
  clientId: number
  categoryId: number
  speakerId: number
  moderatorId: number
  tagNames: string[]
  ivsChannelArn: string
  speakerName: string
}

interface WebinarStreamRoomProps {
  params: {
    webinarId: string
    locale: Locale
  }
}

type StreamHealth = 'healthy' | 'stale' | 'unknown'

export default function WebinarStreamRoom({ params }: WebinarStreamRoomProps) {
  const { webinarId, locale } = params
  const t = getTranslations(locale)
  const router = useRouter()
  const videoRef = useRef<HTMLVideoElement>(null)
  const hlsRef = useRef<any>(null)
  const retryTimeoutRef = useRef<NodeJS.Timeout>()
  const healthCheckIntervalRef = useRef<NodeJS.Timeout>()

  // State management
  const [streamConfig, setStreamConfig] = useState<StreamConfig | null>(null)
  const [webinar, setWebinar] = useState<Webinar | null>(null)
  const [upcomingWebinars, setUpcomingWebinars] = useState<Webinar[]>([])
  const [recentWebinars, setRecentWebinars] = useState<Webinar[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isRetrying, setIsRetrying] = useState(false)
  const [retryCount, setRetryCount] = useState(0)
  const [streamHealth, setStreamHealth] = useState<StreamHealth>('unknown')
  const [isVideoLoading, setIsVideoLoading] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [lastHealthCheck, setLastHealthCheck] = useState<Date>(new Date())
  const [hlsSupported, setHlsSupported] = useState<boolean | null>(null)

  // Check HLS support
  useEffect(() => {
    const checkHlsSupport = async () => {
      try {
        const Hls = (await import('hls.js')).default
        setHlsSupported(Hls.isSupported())
      } catch {
        // Check native support
        const video = document.createElement('video')
        setHlsSupported(video.canPlayType('application/vnd.apple.mpegurl') !== '')
      }
    }
    checkHlsSupport()
  }, [])

  // Cleanup HLS instance
  const cleanupHls = useCallback(() => {
    if (hlsRef.current) {
      try {
        hlsRef.current.destroy()
        hlsRef.current = null
      } catch (e) {
        console.log('HLS cleanup completed')
      }
    }
  }, [])

  // Fetch webinar data
  const fetchWebinarData = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/webinars/${webinarId}`)
      if (!response.ok) {
        if (response.status === 500) {
          throw new Error(`Server error: Unable to fetch webinar data`)
        }
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data = await response.json()
      return data
    } catch (error) {
      console.error("Error fetching webinar data:", error)
      throw error
    }
  }

  // Fetch stream configuration - FIXED ENDPOINT
  const fetchStreamConfig = async () => {
    try {
      // Using the correct endpoint: /api/streams/{id}/stream
      const response = await fetch(`${API_BASE_URL}/api/streams/${webinarId}/stream`)
      if (!response.ok) {
        if (response.status === 500) {
          throw new Error(`Server error: Unable to fetch stream configuration`)
        }
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data = await response.json()
      return data
    } catch (error) {
      console.error("Error fetching stream config:", error)
      throw error
    }
  }

  // Fetch related webinars
  const fetchRelatedWebinars = async () => {
    try {
      const [upcomingResponse, recentResponse] = await Promise.allSettled([
        fetch(`${API_BASE_URL}/api/webinars?status=upcoming&limit=5`),
        fetch(`${API_BASE_URL}/api/webinars?status=completed&limit=5`)
      ])

      if (upcomingResponse.status === 'fulfilled' && upcomingResponse.value.ok) {
        const upcomingData = await upcomingResponse.value.json()
        setUpcomingWebinars(upcomingData.webinars || [])
      }

      if (recentResponse.status === 'fulfilled' && recentResponse.value.ok) {
        const recentData = await recentResponse.value.json()
        setRecentWebinars(recentData.webinars || [])
      }
    } catch (error) {
      console.error("Error fetching related webinars:", error)
    }
  }

  // Initialize data with better error handling
  const initializeData = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)

      // Use Promise.allSettled to handle both API calls independently
      const [webinarResult, streamResult] = await Promise.allSettled([
        fetchWebinarData(),
        fetchStreamConfig()
      ])

      // Handle webinar data
      if (webinarResult.status === 'fulfilled') {
        setWebinar(webinarResult.value)
      } else {
        console.error('Failed to fetch webinar data:', webinarResult.reason)
      }

      // Handle stream config
      if (streamResult.status === 'fulfilled') {
        const config = streamResult.value
        setStreamConfig(config)
        setStreamHealth(config.isLive ? 'healthy' : 'stale')
        setLastHealthCheck(new Date())

        // If stream is live and we have a video element, load the stream
        if (config.isLive && config.playbackUrl && videoRef.current && hlsSupported) {
          loadVideoStream(config.playbackUrl)
        }
      } else {
        console.error('Failed to fetch stream config:', streamResult.reason)
        
        // Set specific error messages based on the error
        const streamError = streamResult.reason
        if (streamError.message?.includes('404')) {
          setError('Webinar not found')
        } else if (streamError.message?.includes('403')) {
          setError('Access denied. Please make sure you are registered for this webinar.')
        } else if (streamError.message?.includes('500')) {
          setError('Server error. Please try again later.')
        } else {
          setError('Failed to load stream configuration')
        }
      }

      // If both failed, show an error
      if (webinarResult.status === 'rejected' && streamResult.status === 'rejected') {
        setError('Unable to load webinar. Please check your connection and try again.')
      }

      // Fetch related webinars regardless of main webinar status
      await fetchRelatedWebinars()

    } catch (error) {
      console.error('Error in initializeData:', error)
      setError('Failed to load webinar data. Please try again later.')
    } finally {
      // Always set loading to false
      setIsLoading(false)
    }
  }, [webinarId, hlsSupported])

  // Load video stream
  const loadVideoStream = useCallback(async (playbackUrl: string) => {
    if (!videoRef.current || !playbackUrl) return

    try {
      setIsVideoLoading(true)
      setError(null)

      const video = videoRef.current
      cleanupHls()

      if (playbackUrl.includes('.m3u8')) {
        try {
          const Hls = (await import('hls.js')).default
          
          if (Hls.isSupported()) {
            const hls = new Hls({
              enableWorker: true,
              lowLatencyMode: true,
              backBufferLength: 30,
              maxBufferLength: 60,
              startLevel: -1,
              capLevelToPlayerSize: true,
              debug: false
            })
            
            hlsRef.current = hls

            hls.on(Hls.Events.MANIFEST_PARSED, () => {
              setIsVideoLoading(false)
              setStreamHealth('healthy')
              video.play().catch(console.log)
            })

            hls.on(Hls.Events.ERROR, (event, data) => {
              console.error('HLS error:', data)
              if (data.fatal) {
                setError('Stream connection failed')
                setStreamHealth('unknown')
              }
            })

            hls.loadSource(playbackUrl)
            hls.attachMedia(video)

          } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
            // Native HLS support (Safari)
            video.src = playbackUrl
            setStreamHealth('healthy')
            setIsVideoLoading(false)
          } else {
            setError('Your browser does not support HLS streaming')
            setIsVideoLoading(false)
          }
        } catch (hlsError) {
          console.error('HLS.js error:', hlsError)
          setError('Failed to initialize video player')
          setIsVideoLoading(false)
        }
      } else {
        // Regular video formats
        video.src = playbackUrl
        setStreamHealth('healthy')
        setIsVideoLoading(false)
      }

    } catch (error) {
      console.error('Video loading error:', error)
      setError('Failed to load video stream')
    } finally {
      setIsVideoLoading(false)
    }
  }, [cleanupHls])

  // Auto-retry mechanism
  const handleRetry = useCallback(() => {
    if (retryCount >= 3) {
      setError('Maximum retry attempts reached. Please refresh the page.')
      return
    }

    setIsRetrying(true)
    setRetryCount(prev => prev + 1)
    
    retryTimeoutRef.current = setTimeout(() => {
      setIsRetrying(false)
      initializeData()
    }, 2000 * Math.pow(2, retryCount)) // Exponential backoff
  }, [retryCount, initializeData])

  // Manual refresh
  const handleRefresh = useCallback(() => {
    setRetryCount(0)
    cleanupHls()
    initializeData()
  }, [initializeData, cleanupHls])

  // Video controls
  const toggleFullscreen = useCallback(() => {
    if (!videoRef.current) return
    if (!isFullscreen) {
      videoRef.current.requestFullscreen?.()
    } else {
      document.exitFullscreen?.()
    }
  }, [isFullscreen])

  const toggleMute = useCallback(() => {
    if (!videoRef.current) return
    videoRef.current.muted = !videoRef.current.muted
    setIsMuted(videoRef.current.muted)
  }, [])

  // Navigation helpers
  const handleWatchWebinar = (webinarId: number) => {
    router.push(`/${locale}/webinars/${webinarId}/stream`)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString(locale, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  // Effects
  useEffect(() => {
    initializeData()
    
    return () => {
      if (retryTimeoutRef.current) clearTimeout(retryTimeoutRef.current)
      if (healthCheckIntervalRef.current) clearInterval(healthCheckIntervalRef.current)
      cleanupHls()
    }
  }, [initializeData, cleanupHls])

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement)
    }
    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange)
  }, [])

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="text-center text-white">
          <Loader2 className="h-12 w-12 animate-spin mx-auto mb-4" />
          <h2 className="text-2xl font-semibold mb-2">{t.loading}</h2>
          <p className="text-blue-200">{t.pleasewait}</p>
        </div>
      </div>
    )
  }

  // Error state with retry option
  if (error && !streamConfig && !webinar) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="text-center text-white max-w-md mx-auto p-6">
          <AlertCircle className="h-16 w-16 mx-auto mb-4 text-red-400" />
          <h2 className="text-2xl font-semibold mb-4">{t.error}</h2>
          <p className="text-blue-200 mb-6">{error}</p>
          <div className="space-y-3">
            <Button 
              onClick={handleRefresh} 
              className="w-full bg-blue-600 hover:bg-blue-700"
              disabled={isRetrying}
            >
              {isRetrying ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {t.retrying}
                </>
              ) : (
                <>
                  <RefreshCw className="mr-2 h-4 w-4" />
                  {t.tryagain}
                </>
              )}
            </Button>
            <Button 
              variant="outline" 
              onClick={() => router.push(`/${locale}/webinars`)}
              className="w-full border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t.backtowebinars}
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      {/* Header */}
      <div className="bg-black/20 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Button
              variant="ghost"
              onClick={() => router.push(`/${locale}/webinars`)}
              className="text-white hover:bg-white/10"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t.backtowebinars}
            </Button>
            
            <div className="flex items-center space-x-4">
              {/* Stream Health Indicator */}
              <div className="flex items-center space-x-2">
                {streamHealth === 'healthy' ? (
                  <Wifi className="h-4 w-4 text-green-400" />
                ) : (
                  <WifiOff className="h-4 w-4 text-red-400" />
                )}
                <Badge 
                  variant={streamHealth === 'healthy' ? 'default' : 'secondary'}
                  className={
                    streamHealth === 'healthy' 
                      ? 'bg-green-600 hover:bg-green-700' 
                      : 'bg-red-600 hover:bg-red-700'
                  }
                >
                  {streamHealth === 'healthy' ? t.live : t.offline}
                </Badge>
              </div>

              {/* Refresh Button */}
              <Button
                variant="ghost"
                size="sm"
                onClick={handleRefresh}
                className="text-white hover:bg-white/10"
                disabled={isLoading || isRetrying}
              >
                <RefreshCw className={`h-4 w-4 ${(isLoading || isRetrying) ? 'animate-spin' : ''}`} />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Video Player - Takes up 3 columns on large screens */}
          <div className="lg:col-span-3 space-y-6">
            {/* Video Player */}
            <Card className="bg-black/40 backdrop-blur-sm border-white/20">
              <CardContent className="p-0">
                <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
                  {/* Video Element */}
                  <video
                    ref={videoRef}
                    className="w-full h-full object-contain"
                    controls={false}
                    muted={isMuted}
                    playsInline
                    poster={webinar?.thumbnailImageUrl}
                  />

                  {/* Video Loading Overlay */}
                  {isVideoLoading && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <div className="text-center text-white">
                        <Loader2 className="h-8 w-8 animate-spin mx-auto mb-2" />
                        <p className="text-sm">{t.loadingvideo}</p>
                      </div>
                    </div>
                  )}

                  {/* Stream Offline Overlay */}
                  {streamConfig && !streamConfig.isLive && (
                    <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
                      <div className="text-center text-white max-w-md mx-auto p-6">
                        <Play className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                        <h3 className="text-xl font-semibold mb-2">{t.streamoffline}</h3>
                        <p className="text-gray-300 mb-4">{t.streamofflinemessage}</p>
                        {webinar?.scheduledDateTime && (
                          <div className="flex items-center justify-center space-x-2 text-sm text-gray-300">
                            <Calendar className="h-4 w-4" />
                            <span>{formatDate(webinar.scheduledDateTime)}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Video Controls */}
                  <div className="absolute bottom-4 right-4 flex space-x-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={toggleMute}
                      className="bg-black/50 hover:bg-black/70"
                    >
                      {isMuted ? (
                        <VolumeX className="h-4 w-4" />
                      ) : (
                        <Volume2 className="h-4 w-4" />
                      )}
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={toggleFullscreen}
                      className="bg-black/50 hover:bg-black/70"
                    >
                      {isFullscreen ? (
                        <Minimize className="h-4 w-4" />
                      ) : (
                        <Maximize className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Webinar Information */}
            {webinar && (
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-2xl text-white mb-2">
                        {webinar.title}
                      </CardTitle>
                      <div className="flex items-center space-x-4 text-sm text-blue-200">
                        <div className="flex items-center space-x-1">
                          <Users className="h-4 w-4" />
                          <span>{webinar.speakerName}</span>
                        </div>
                        {webinar.scheduledDateTime && (
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{formatDate(webinar.scheduledDateTime)}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <Badge 
                      className={
                        webinar.webinarStatus === 'live' 
                          ? 'bg-red-600 hover:bg-red-700' 
                          : webinar.webinarStatus === 'upcoming'
                          ? 'bg-blue-600 hover:bg-blue-700'
                          : 'bg-gray-600 hover:bg-gray-700'
                      }
                    >
                      {webinar.webinarStatus}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 mb-4">{webinar.description}</p>
                  {webinar.tagNames && webinar.tagNames.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {webinar.tagNames.map((tag, index) => (
                        <Badge 
                          key={index} 
                          variant="outline" 
                          className="border-blue-400 text-blue-400"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar - Takes up 1 column on large screens */}
          <div className="lg:col-span-1 space-y-6">
            {/* Upcoming Webinars */}
            {upcomingWebinars.length > 0 && (
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardHeader>
                  <CardTitle className="text-lg text-white">{t.upcomingwebinars}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {upcomingWebinars.slice(0, 3).map((upcoming) => (
                    <div 
                      key={upcoming.id}
                      className="p-3 bg-black/20 rounded-lg hover:bg-black/30 cursor-pointer transition-colors"
                      onClick={() => handleWatchWebinar(upcoming.id)}
                    >
                      <h4 className="text-white font-medium text-sm mb-1 line-clamp-2">
                        {upcoming.title}
                      </h4>
                      <div className="flex items-center space-x-2 text-xs text-blue-200">
                        <Calendar className="h-3 w-3" />
                        <span>{formatDate(upcoming.scheduledDateTime)}</span>
                      </div>
                      <p className="text-xs text-gray-400 mt-1">{upcoming.speakerName}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Recent Webinars */}
            {recentWebinars.length > 0 && (
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardHeader>
                  <CardTitle className="text-lg text-white">{t.recentwebinars}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {recentWebinars.slice(0, 3).map((recent) => (
                    <div 
                      key={recent.id}
                      className="p-3 bg-black/20 rounded-lg hover:bg-black/30 cursor-pointer transition-colors"
                      onClick={() => handleWatchWebinar(recent.id)}
                    >
                      <h4 className="text-white font-medium text-sm mb-1 line-clamp-2">
                        {recent.title}
                      </h4>
                      <div className="flex items-center space-x-2 text-xs text-blue-200">
                        <Clock className="h-3 w-3" />
                        <span>{formatDate(recent.scheduledDateTime)}</span>
                      </div>
                      <p className="text-xs text-gray-400 mt-1">{recent.speakerName}</p>
                      {recent.replayAvailable && (
                        <Badge className="mt-1 text-xs bg-green-600 hover:bg-green-700">
                          {t.replayavailable}
                        </Badge>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Stream Information */}
            {streamConfig && (
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardHeader>
                  <CardTitle className="text-lg text-white">{t.streaminfo}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-300">{t.status}:</span>
                    <Badge 
                      className={
                        streamConfig.isLive 
                          ? 'bg-green-600 hover:bg-green-700' 
                          : 'bg-gray-600 hover:bg-gray-700'
                      }
                    >
                      {streamConfig.isLive ? t.live : t.offline}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-300">{t.lastupdated}:</span>
                    <span className="text-white">
                      {lastHealthCheck.toLocaleTimeString()}
                    </span>
                  </div>
                  {streamConfig.startTime && (
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-300">{t.starttime}:</span>
                      <span className="text-white">
                        {new Date(streamConfig.startTime).toLocaleTimeString()}
                      </span>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}