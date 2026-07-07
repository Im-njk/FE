import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

export default function SettingsPage() {
  return (
    <div className="max-w-lg space-y-6">
      <div>
        <h3 className="font-medium text-text mb-3">Change Password</h3>
        <div className="space-y-3">
          <Input label="Current Password" type="password" />
          <Input label="New Password" type="password" />
          <Input label="Confirm Password" type="password" />
          <Button>Update Password</Button>
        </div>
      </div>
      <div className="pt-6 border-t border-border">
        <h3 className="font-medium text-text mb-3">Preferences</h3>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" defaultChecked className="accent-primary rounded" />
          Email notifications
        </label>
        <label className="flex items-center gap-2 text-sm mt-2">
          <input type="checkbox" defaultChecked className="accent-primary rounded" />
          SMS notifications
        </label>
      </div>
    </div>
  )
}
