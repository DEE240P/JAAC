import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Lock } from "lucide-react"

export const metadata = {
  title: "Admin | JAACS Barbershop",
}

export default function AdminPage() {
  return (
    <div className="py-24 bg-background min-h-screen">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <Card className="bg-card border-gold/30">
          <CardHeader className="text-center">
            <Lock className="mx-auto h-16 w-16 text-gold mb-4" />
            <CardTitle className="text-3xl font-serif text-foreground">Admin Dashboard</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-muted-foreground mb-6">This is a placeholder for the admin dashboard.</p>
            <p className="text-sm text-muted-foreground">TODO: Implement authentication and admin features</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
