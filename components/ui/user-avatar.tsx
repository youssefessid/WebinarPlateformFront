"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Camera, Loader2 } from "lucide-react"
import type { User } from "@/types/user"

interface UserAvatarProps {
  user: User | null
  className?: string
  size?: "sm" | "md" | "lg" | "xl"
  editable?: boolean
  onAvatarChange?: (avatarUrl: string) => void
}

export function UserAvatar({ user, className = "", size = "md", editable = false, onAvatarChange }: UserAvatarProps) {
  const [isUploading, setIsUploading] = useState(false)
  const [avatarUrl, setAvatarUrl] = useState<string | null>(user?.avatar || null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Get initials from user's name
  const getInitials = () => {
    if (!user) return "?"

    const firstInitial = user.firstName ? user.firstName.charAt(0).toUpperCase() : ""
    const lastInitial = user.lastName ? user.lastName.charAt(0).toUpperCase() : ""

    return firstInitial + lastInitial || "?"
  }

  // Determine size class
  const sizeClass = {
    sm: "h-8 w-8 text-xs",
    md: "h-10 w-10 text-sm",
    lg: "h-16 w-16 text-xl",
    xl: "h-24 w-24 text-3xl",
  }[size]

  const handleAvatarClick = () => {
    if (editable && fileInputRef.current) {
      fileInputRef.current.click()
    }
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Check file type
    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file")
      return
    }

    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert("File size should be less than 5MB")
      return
    }

    try {
      setIsUploading(true)

      // Create a temporary URL for preview
      const tempUrl = URL.createObjectURL(file)
      setAvatarUrl(tempUrl)

      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Update the user object in localStorage to persist the avatar URL
      if (user && user.id) {
        const currentUser = JSON.parse(localStorage.getItem("user") || "{}")
        currentUser.avatar = tempUrl
        localStorage.setItem("user", JSON.stringify(currentUser))

        // Notify parent component if callback provided
        if (onAvatarChange) {
          onAvatarChange(tempUrl)
        }
      }

      console.log("Avatar updated successfully")
    } catch (error) {
      console.error("Error uploading avatar:", error)
      alert("Failed to upload avatar. Please try again.")
      // Revert to original avatar
      setAvatarUrl(user?.avatar || null)
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div
      className={`relative ${editable ? "group cursor-pointer" : ""}`}
      onClick={editable ? handleAvatarClick : undefined}
    >
      <Avatar className={`${sizeClass} ${className}`}>
        <AvatarImage src={avatarUrl || ""} alt={user ? `${user.firstName} ${user.lastName}` : "User"} />
        <AvatarFallback className="bg-primary/10 text-primary font-semibold">
          {isUploading ? <Loader2 className="h-4 w-4 animate-spin" /> : getInitials()}
        </AvatarFallback>
      </Avatar>

      {editable && (
        <>
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
            <Camera className="h-5 w-5 text-white" />
          </div>
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept="image/*"
            onChange={handleFileChange}
            disabled={isUploading}
          />
        </>
      )}
    </div>
  )
}
