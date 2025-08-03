"use client"

import { useState } from "react"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Search, X } from "lucide-react"

const SearchBox = () => {
  const [searchQuery, setSearchQuery] = useState("")

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      console.log("Searching for:", searchQuery)
      // Add your search logic here
    }
  }

  const clearSearch = () => {
    setSearchQuery("")
  }

  return (
    <form onSubmit={handleSearch} className="relative w-full">
      <div className="relative flex items-center">
        <Input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pr-20 h-10 focus-visible:ring-0 focus-visible:outline-none border border-primary focus-visible:border-primary text-foreground"
        />
        
        {/* Clear button */}
        {searchQuery && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={clearSearch}
            className="absolute right-12 h-6 w-6 hover:bg-gray-100"
          >
            <X className="h-3 w-3" />
          </Button>
        )}
        
        {/* Search button */}
        <Button
          type="submit"
          size="sm"
          className="absolute right-1 top-1 h-8 px-3"
          disabled={!searchQuery.trim()}
        >
          <Search className="h-4 w-4" />
        </Button>
      </div>
    </form>
  )
}

export default SearchBox