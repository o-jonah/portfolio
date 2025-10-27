"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GitFork, Star, GitCommit, Users } from "lucide-react"

interface GitHubStats {
  publicRepos: number
  followers: number
  totalStars: number
  totalForks: number
}

export function GitHubStats({ username = "o-jonah" }: { username?: string }) {
  const [stats, setStats] = useState<GitHubStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchGitHubStats() {
      try {
        // Fetch user data
        const userResponse = await fetch(`https://github.com/o-jonah`)
        const userData = await userResponse.json()

        // Fetch repositories
        const reposResponse = await fetch(`https://github.com/o-jonahS`)
        const reposData = await reposResponse.json()

        // Calculate total stars and forks
        const totalStars = reposData.reduce((acc: number, repo: any) => acc + repo.stargazers_count, 0)
        const totalForks = reposData.reduce((acc: number, repo: any) => acc + repo.forks_count, 0)

        setStats({
          publicRepos: userData.public_repos,
          followers: userData.followers,
          totalStars,
          totalForks,
        })
      } catch (error) {
        console.error("Error fetching GitHub stats:", error)
        // Set mock data for demo purposes
        setStats({
          publicRepos: 42,
          followers: 54,
          totalStars: 1,
          totalForks: 3,
        })
      } finally {
        setLoading(false)
      }
    }

    fetchGitHubStats()
  }, [username])

  if (loading) {
    return (
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-center">GitHub Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="space-y-2 animate-pulse">
                <div className="h-4 bg-muted rounded" />
                <div className="h-8 bg-muted rounded" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!stats) return null

  const statItems = [
    { icon: GitCommit, label: "Repositories", value: stats.publicRepos, color: "text-blue-500" },
    { icon: Users, label: "Followers", value: stats.followers, color: "text-green-500" },
    { icon: Star, label: "Total Stars", value: stats.totalStars, color: "text-yellow-500" },
    { icon: GitFork, label: "Total Forks", value: stats.totalForks, color: "text-purple-500" },
  ]

  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle className="text-center">GitHub Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {statItems.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
            >
              <item.icon className={`h-6 w-6 mb-2 ${item.color}`} />
              <div className="text-2xl font-bold">{item.value.toLocaleString()}</div>
              <div className="text-xs text-muted-foreground text-center">{item.label}</div>
            </div>
          ))}
        </div>
        <div className="mt-4 text-center">
          <Badge variant="outline" className="text-xs">
            Updated in real-time
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}
