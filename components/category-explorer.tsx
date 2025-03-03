"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Compass, X } from "lucide-react"

const categories = ["Development", "Marketing", "Business", "Design", "Personal Development", "Technology"]

interface CategoryExplorerProps {
  onCategorySelect: (category: string | null) => void
}

export function CategoryExplorer({ onCategorySelect }: CategoryExplorerProps) {
  const [activeCategory, setActiveCategory] = React.useState<string | null>(null)

  const handleCategorySelect = (category: string) => {
    setActiveCategory(category)
    onCategorySelect(category)
  }

  const clearCategory = () => {
    setActiveCategory(null)
    onCategorySelect(null)
  }

  return (
    <div className="flex items-center gap-2">
      {activeCategory && (
        <div className="flex items-center gap-2 rounded-lg bg-accent px-3 py-1">
          <span className="text-sm font-medium">{activeCategory}</span>
          <Button variant="ghost" size="icon" className="h-5 w-5 hover:bg-transparent" onClick={clearCategory}>
            <X className="h-3 w-3" />
          </Button>
        </div>
      )}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="dark:bg-[#FFD6BA] dark:text-primary dark:hover:bg-[#FFD6BA]/90">
            <Compass className="mr-2 h-4 w-4" />
            {activeCategory ? "Change Category" : "Explore Categories"}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-[200px]">
          {categories.map((category) => (
            <DropdownMenuItem key={category} onClick={() => handleCategorySelect(category)}>
              {category}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

