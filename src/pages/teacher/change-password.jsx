import { useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { toast } from "sonner"
import { LockIcon, Loader2Icon } from "lucide-react"

import API from "@/api/axios"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function TeacherChangePassword() {
    const { slug } = useParams()
    const navigate = useNavigate()
    const [form, setForm] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" })
    const [loading, setLoading] = useState(false)

    async function handleSubmit(event) {
        event.preventDefault()
        if (form.newPassword !== form.confirmPassword) {
            toast.error("New passwords do not match")
            return
        }
        setLoading(true)
        try {
            await API.put("/api/school/manage/settings/password", {
                currentPassword: form.currentPassword,
                newPassword: form.newPassword,
            })
            const auth = JSON.parse(localStorage.getItem("school_auth"))
            localStorage.setItem("school_auth", JSON.stringify({
                ...auth,
                user: { ...auth.user, mustChangePassword: false },
            }))
            toast.success("Password changed successfully")
            navigate(`/${slug}/teacher/dashboard`, { replace: true })
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to change password")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex min-h-full items-center justify-center px-4 py-12">
            <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="mb-6 space-y-2">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
                        <LockIcon className="size-5" />
                    </div>
                    <h1 className="text-xl font-semibold text-foreground">Change your password</h1>
                    <p className="text-sm text-muted-foreground">For security, create a new password before continuing to your teacher portal.</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="currentPassword">Temporary password</Label>
                        <Input id="currentPassword" type="password" required value={form.currentPassword} onChange={(e) => setForm((p) => ({ ...p, currentPassword: e.target.value }))} autoComplete="current-password" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="newPassword">New password</Label>
                        <Input id="newPassword" type="password" required minLength={6} value={form.newPassword} onChange={(e) => setForm((p) => ({ ...p, newPassword: e.target.value }))} autoComplete="new-password" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="confirmPassword">Confirm new password</Label>
                        <Input id="confirmPassword" type="password" required minLength={6} value={form.confirmPassword} onChange={(e) => setForm((p) => ({ ...p, confirmPassword: e.target.value }))} autoComplete="new-password" />
                    </div>
                    <Button type="submit" className="w-full" disabled={loading}>
                        {loading ? <><Loader2Icon className="mr-2 size-4 animate-spin" />Saving…</> : "Continue"}
                    </Button>
                </form>
            </div>
        </div>
    )
}
