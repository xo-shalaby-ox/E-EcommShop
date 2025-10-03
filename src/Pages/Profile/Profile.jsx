import { motion } from "framer-motion";
import { User, Mail, Phone, MapPin, Calendar, Edit2 } from "lucide-react";
import { useContext } from "react";
import { userContext } from "@/Context/userContext/UserContext";

export default function Profile() {
  const { userName } = useContext(userContext);

  return (
    <div className="min-h-screen bg-background text-foreground py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-4">
            <div className="p-3 bg-primary/10 rounded-full">
              <User className="w-8 h-8 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl font-bold mb-4">My Profile</h1>
          <p className="text-muted-foreground">
            Manage your account information and preferences
          </p>
        </motion.div>

        <div className="space-y-6">
          {/* Profile Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-card border rounded-2xl p-8"
          >
            <div className="flex items-center space-x-6">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
                <User className="w-10 h-10 text-primary" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-2">{userName || 'User'}</h2>
                <p className="text-muted-foreground">Member since 2024</p>
              </div>
              <button className="flex items-center space-x-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:opacity-90 transition-opacity">
                <Edit2 className="w-4 h-4" />
                <span>Edit Profile</span>
              </button>
            </div>
          </motion.div>

          {/* Profile Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card border rounded-2xl p-8"
          >
            <h3 className="text-xl font-semibold mb-6">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary/5 rounded-lg">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium">user@example.com</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary/5 rounded-lg">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p className="font-medium">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary/5 rounded-lg">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Address</p>
                  <p className="font-medium">123 Main St, City, State</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary/5 rounded-lg">
                  <Calendar className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Joined</p>
                  <p className="font-medium">January 2024</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Account Settings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-card border rounded-2xl p-8"
          >
            <h3 className="text-xl font-semibold mb-6">Account Settings</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-border">
                <span className="font-medium">Email Notifications</span>
                <button className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm">
                  Enabled
                </button>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-border">
                <span className="font-medium">Marketing Emails</span>
                <button className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm">
                  Disabled
                </button>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-border">
                <span className="font-medium">Two-Factor Authentication</span>
                <button className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm">
                  Setup
                </button>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="font-medium">Privacy Settings</span>
                <button className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm">
                  Manage
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}