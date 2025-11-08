import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { news } from "@/lib/mock-data"
import Link from "next/link"

export function NewsFeed() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>News Feed</CardTitle>
        <CardDescription>Latest updates from the crypto world</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {news.map((item) => (
            <li key={item.id}>
              <Link href={item.url} target="_blank" rel="noopener noreferrer" className="group">
                <p className="font-semibold group-hover:text-primary transition-colors">
                  {item.title}
                </p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>{item.source}</span>
                  <span>&middot;</span>
                  <span>{item.publishedAt}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
