"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface ArticlesSearchProps {
  query: string
  sort: string
  onSearch: (query: string) => void
  onSortChange: (sort: string) => void
}

export function ArticlesSearch({ query, sort, onSearch, onSortChange }: ArticlesSearchProps) {
  const [searchValue, setSearchValue] = useState(query)

  // Debounce pour la recherche
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchValue !== query) {
        onSearch(searchValue)
      }
    }, 300)

    return () => clearTimeout(timer)
  }, [searchValue, query, onSearch])

  // Synchroniser avec les paramètres URL
  useEffect(() => {
    setSearchValue(query)
  }, [query])

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(searchValue)
  }

  return (
    <div className="space-y-4">
      {/* Barre de recherche */}
      <form onSubmit={handleSearchSubmit} className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            type="text"
            placeholder="Rechercher dans les articles..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button type="submit" variant="outline">
          Rechercher
        </Button>
      </form>

      {/* Sélecteur de tri */}
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-muted-foreground">Trier par :</span>
        <Select value={sort} onValueChange={onSortChange}>
          <SelectTrigger className="w-fit">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="desc">Plus récents</SelectItem>
            <SelectItem value="asc">Plus anciens</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
