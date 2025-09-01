import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useAdmin } from "@/contexts/AdminContext";
import { useToast } from "@/hooks/use-toast";
import { Shield, Edit, LogOut } from "lucide-react";

export function AdminLogin() {
  const [password, setPassword] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const { isAdmin, isEditMode, login, logout, toggleEditMode } = useAdmin();
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await login(password);
    
    if (success) {
      toast({
        title: "Admin access granted",
        description: "You can now edit website content.",
      });
      setIsOpen(false);
      setPassword("");
    } else {
      toast({
        title: "Access denied",
        description: "Invalid password. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (isAdmin) {
    return (
      <div className="flex items-center gap-2">
        <Button
          onClick={toggleEditMode}
          variant={isEditMode ? "default" : "outline"}
          size="sm"
          data-testid="button-toggle-edit-mode"
        >
          <Edit className="h-4 w-4 mr-1" />
          {isEditMode ? "Exit Edit" : "Edit Mode"}
        </Button>
        <Button
          onClick={logout}
          variant="ghost"
          size="sm"
          data-testid="button-admin-logout"
        >
          <LogOut className="h-4 w-4 mr-1" />
          Logout
        </Button>
      </div>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" data-testid="button-admin-access">
          <Shield className="h-4 w-4 mr-1" />
          Admin Access
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Admin Login</DialogTitle>
        </DialogHeader>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Enter Admin Password</CardTitle>
            <CardDescription>
              Access admin features to edit website content and manage data.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="admin-password">Password</Label>
                <Input
                  id="admin-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  data-testid="input-admin-password"
                  required
                />
              </div>
              <Button type="submit" className="w-full" data-testid="button-admin-login">
                Login
              </Button>
            </form>
          </CardContent>
        </Card>
      </DialogContent>
    </Dialog>
  );
}