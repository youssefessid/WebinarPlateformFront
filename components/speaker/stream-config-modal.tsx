"use client"

import { useState, useEffect } from "react"
import { Copy, Eye, EyeOff, ExternalLink, Loader2, Wifi, WifiOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useToast } from "@/hooks/use-toast"
import { getStreamConfig, getStreamStatus, type StreamConfigDTO } from "@/services/speaker-service"

interface StreamConfigModalProps {
  isOpen: boolean
  onClose: () => void
  webinarId: number
  webinarTitle: string
}

export function StreamConfigModal({ isOpen, onClose, webinarId, webinarTitle }: StreamConfigModalProps) {
  const [streamConfig, setStreamConfig] = useState<StreamConfigDTO | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [showStreamKey, setShowStreamKey] = useState(false)
  const [isLive, setIsLive] = useState(false)
  const [statusLoading, setStatusLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { toast } = useToast()

  // Load stream config when modal opens
  useEffect(() => {
    if (isOpen && webinarId) {
      loadStreamConfig()
      checkStreamStatus()
    }
  }, [isOpen, webinarId])

  // Poll stream status every 30 seconds when modal is open
  useEffect(() => {
    if (!isOpen) return

    const interval = setInterval(() => {
      checkStreamStatus()
    }, 30000)

    return () => clearInterval(interval)
  }, [isOpen, webinarId])

  const loadStreamConfig = async () => {
    setIsLoading(true)
    setError(null)
    
    try {
      const config = await getStreamConfig(webinarId)
      setStreamConfig(config)
    } catch (error: any) {
      console.error('Error loading stream config:', error)
      setError(error.response?.data?.message || 'Failed to load stream configuration')
    } finally {
      setIsLoading(false)
    }
  }

  const checkStreamStatus = async () => {
    if (!webinarId) return
    
    setStatusLoading(true)
    try {
      const status = await getStreamStatus(webinarId)
      setIsLive(status)
    } catch (error) {
      console.error('Error checking stream status:', error)
    } finally {
      setStatusLoading(false)
    }
  }

  const copyToClipboard = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text)
      toast({
        title: "Copied!",
        description: `${label} copied to clipboard`,
      })
    } catch (error) {
      console.error('Failed to copy:', error)
      toast({
        title: "Copy failed",
        description: "Please copy the text manually",
        variant: "destructive",
      })
    }
  }

  const maskedStreamKey = streamConfig?.streamKey 
    ? `${streamConfig.streamKey.substring(0, 8)}${'*'.repeat(streamConfig.streamKey.length - 16)}${streamConfig.streamKey.substring(streamConfig.streamKey.length - 8)}`
    : ''

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            Stream Configuration
            <div className="flex items-center gap-2">
              {statusLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  {isLive ? <Wifi className="h-4 w-4 text-green-500" /> : <WifiOff className="h-4 w-4 text-gray-400" />}
                  <Badge variant={isLive ? "default" : "secondary"} className={isLive ? "bg-red-500" : ""}>
                    {isLive ? "LIVE" : "OFFLINE"}
                  </Badge>
                </>
              )}
            </div>
          </DialogTitle>
          <DialogDescription>
            Configure your streaming software (OBS) with these settings for: <strong>{webinarTitle}</strong>
          </DialogDescription>
        </DialogHeader>

        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-8 w-8 animate-spin" />
            <span className="ml-2">Loading stream configuration...</span>
          </div>
        ) : error ? (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        ) : streamConfig ? (
          <div className="space-y-6">
            {/* Stream Status Alert */}
            {isLive && (
              <Alert className="border-green-200 bg-green-50">
                <Wifi className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800">
                  Your stream is currently <strong>LIVE</strong>. Participants can now join and watch your webinar.
                </AlertDescription>
              </Alert>
            )}

            {/* Ingest Server */}
            <div className="space-y-2">
              <Label htmlFor="ingest-server">Ingest Server URL</Label>
              <div className="flex gap-2">
                <Input
                  id="ingest-server"
                  value={streamConfig.ingestServer}
                  readOnly
                  className="font-mono text-sm"
                />
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => copyToClipboard(streamConfig.ingestServer, "Ingest server URL")}
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Stream Key */}
            <div className="space-y-2">
              <Label htmlFor="stream-key" className="flex items-center gap-2">
                Stream Key
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowStreamKey(!showStreamKey)}
                  className="h-6 px-2"
                >
                  {showStreamKey ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                  {showStreamKey ? "Hide" : "Show"}
                </Button>
              </Label>
              <div className="flex gap-2">
                <Input
                  id="stream-key"
                  value={showStreamKey ? streamConfig.streamKey : maskedStreamKey}
                  readOnly
                  className="font-mono text-sm"
                  type={showStreamKey ? "text" : "password"}
                />
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => copyToClipboard(streamConfig.streamKey, "Stream key")}
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Keep your stream key private. Anyone with this key can stream to your webinar.
              </p>
            </div>

            {/* OBS Setup Instructions */}
            <div className="rounded-lg border bg-muted/50 p-4">
              <h4 className="font-medium mb-3">OBS Studio Setup Instructions:</h4>
              <ol className="space-y-2 text-sm text-muted-foreground">
                <li>1. Open OBS Studio and go to <strong>File → Settings → Stream</strong></li>
                <li>2. Set <strong>Service</strong> to "Custom..."</li>
                <li>3. Paste the <strong>Ingest Server URL</strong> in the "Server" field</li>
                <li>4. Paste the <strong>Stream Key</strong> in the "Stream Key" field</li>
                <li>5. Click <strong>OK</strong> to save settings</li>
                <li>6. Click <strong>Start Streaming</strong> when you're ready to go live</li>
              </ol>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={() => checkStreamStatus()}
                disabled={statusLoading}
              >
                {statusLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                Refresh Status
              </Button>
              
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => window.open('https://obsproject.com/download', '_blank')}
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Download OBS
                </Button>
                <Button onClick={onClose}>Done</Button>
              </div>
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  )
}
