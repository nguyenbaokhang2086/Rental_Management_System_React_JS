import React, { useState } from "react";
import {
  LayoutDashboard,
  Home,
  Users,
  FileText,
  Settings,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: Home, label: "Rooms", href: "/rooms" },
  { icon: Users, label: "Tenants", href: "/tenants" },
  { icon: FileText, label: "Bills", href: "/bills" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

//handle change active menu

const Sidebar = () => {
  //tao state quan ly active menu
  const [activeMenu, setActiveMenu] = useState("/");

  //handle change active menu
  const handleChangeActiveMenu = (href) => {
    setActiveMenu(href);
  };

  return (
    <aside className="flex h-screen w-64 flex-col border-r bg-white px-4 text-slate-900">
      {/* Header */}
      <div className="flex items-center justify-between py-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">RentMgr</h1>
          <p className="text-sm text-muted-foreground">Rental Management</p>
        </div>

        <button className="text-slate-500 hover:text-black md:hidden">
          <X size={20} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="mt-8 flex-1 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              onClick={() => handleChangeActiveMenu(item.href)}
              key={item.label}
              to={item.href}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-xl px-4 py-3 transition-all",
                item.href === activeMenu
                  ? "bg-black text-white shadow-md"
                  : "text-slate-600 hover:bg-slate-100",
              )}
            >
              <Icon size={22} strokeWidth={item.active ? 2.5 : 2} />
              <span className="text-base font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t py-4">
        <p className="text-sm font-semibold text-slate-500">Property Manager</p>
        <p className="text-xs text-slate-400">v1.0.0</p>
      </div>
    </aside>
  );
};

export default Sidebar;
