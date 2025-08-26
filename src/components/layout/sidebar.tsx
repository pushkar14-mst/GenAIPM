"use client";

import { useState } from "react";
import {
  Kanban,
  Users,
  Calendar,
  MessageSquare,
  RefreshCw,
  Plus,
  Settings,
  BarChart3,
  Home,
  Menu,
  X,
  List,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useSidebar } from "./sidebar-context";

const navigation = [
  { name: "Dashboard", href: "/", icon: Home },
  { name: "Board", href: "/board", icon: Kanban },
  { name: "Backlog", href: "/backlog", icon: List },
  { name: "Sprints", href: "/sprints", icon: Calendar },
  { name: "Standups", href: "/standups", icon: MessageSquare },
  { name: "Retrospectives", href: "/retrospectives", icon: RefreshCw },
  { name: "Team", href: "/team", icon: Users },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Settings", href: "/settings", icon: Settings },
];

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const { collapsed, setCollapsed } = useSidebar();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="bg-background/80 backdrop-blur-sm border"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </Button>
      </div>

      {/* Mobile sidebar */}
      <div
        className={cn(
          "lg:hidden fixed inset-0 z-40 bg-background/80 backdrop-blur-sm transition-opacity",
          mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
      >
        <div
          className={cn(
            "fixed inset-y-0 left-0 z-50 w-64 bg-background border-r transform transition-transform duration-300 ease-in-out",
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <div className="flex h-full flex-col">
            {/* Logo */}
            <div className="flex h-16 items-center justify-between px-6 border-b">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <Kanban className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-lg">GenAI PM</span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileOpen(false)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-1 px-3 py-4">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="group flex items-center px-3 py-2 text-sm font-medium rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  <item.icon className="mr-3 h-5 w-5" />
                  {item.name}
                </a>
              ))}
            </nav>

            {/* Quick Actions */}
            <div className="p-4 border-t">
              <Button className="w-full" size="sm">
                <Plus className="mr-2 h-4 w-4" />
                New Sprint
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div
        className={cn(
          "hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 lg:z-50 lg:bg-background lg:border-r transition-all duration-300 ease-in-out",
          collapsed ? "lg:w-16" : "lg:w-64",
          className
        )}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center justify-between px-6 border-b overflow-hidden">
            <div className="flex items-center space-x-2 min-w-0">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <Kanban className="w-5 h-5 text-white" />
              </div>
              {!collapsed && (
                <span className="font-bold text-lg transition-all duration-300 whitespace-nowrap">
                  GenAI PM
                </span>
              )}
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCollapsed(!collapsed)}
              className={cn(
                "transition-all duration-300 flex-shrink-0",
                collapsed ? "rotate-180" : ""
              )}
            >
              <Menu className="h-4 w-4" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 px-3 py-4 overflow-hidden">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="group flex items-center px-3 py-2 text-sm font-medium rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors overflow-hidden"
                title={collapsed ? item.name : undefined}
              >
                <item.icon
                  className={cn(
                    "h-5 w-5 flex-shrink-0 transition-all duration-300",
                    collapsed ? "mr-0" : "mr-3"
                  )}
                />
                {!collapsed && (
                  <span className="transition-all duration-300 whitespace-nowrap">
                    {item.name}
                  </span>
                )}
              </a>
            ))}
          </nav>

          {/* Quick Actions */}
          <div className="p-4 border-t overflow-hidden">
            <Button className="w-full" size="sm">
              <Plus
                className={cn(
                  "h-4 w-4 flex-shrink-0 transition-all duration-300",
                  collapsed ? "mr-0" : "mr-2"
                )}
              />
              {!collapsed && (
                <span className="transition-all duration-300 whitespace-nowrap">
                  New Sprint
                </span>
              )}
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
