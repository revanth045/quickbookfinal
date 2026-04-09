import {
  LayoutDashboard, Users, Store, Package, FileText,
  Receipt, ShoppingCart, CreditCard, Truck, Percent,
  Settings, BookOpen, Building2, UserCog, LogOut, UserCheck,
} from "lucide-react";
import { Link, useLocation } from "wouter";
import brandLogo from "@assets/image_1775679584141.png";
import { useRole, UserRole, checkAccess } from "@/context/RoleContext";

const navGroups = [
  {
    label: "MAIN",
    items: [
      { icon: LayoutDashboard, label: "Dashboard",  href: "/" },
    ],
  },
  {
    label: "SALES",
    items: [
      { icon: Users,      label: "Customers",   href: "/customers"    },
      { icon: FileText,   label: "Quotes",      href: "/quotes"       },
      { icon: Receipt,    label: "Invoices",    href: "/invoices"     },
      { icon: UserCheck,  label: "Sales Leads", href: "/sales-leads"  },
    ],
  },
  {
    label: "PURCHASING",
    items: [
      { icon: Store,        label: "Vendors",         href: "/vendors"         },
      { icon: ShoppingCart, label: "Purchase Orders", href: "/purchase-orders" },
      { icon: CreditCard,   label: "Bills",           href: "/bills"           },
    ],
  },
  {
    label: "INVENTORY",
    items: [
      { icon: Package, label: "Products",  href: "/products"  },
      { icon: Truck,   label: "Shipments", href: "/shipments" },
    ],
  },
  {
    label: "FINANCE",
    items: [
      { icon: Percent,   label: "Tax Rates",  href: "/tax-rates"  },
      { icon: BookOpen,  label: "Accounting", href: "/accounting" },
      { icon: Building2, label: "Banking",    href: "/banking"    },
    ],
  },
  {
    label: "SYSTEM",
    items: [
      { icon: UserCog,  label: "Users",    href: "/users"    },
      { icon: Settings, label: "Settings", href: "/settings" },
    ],
  },
];

const ROLE_LABEL: Record<UserRole, string> = {
  developer:  "Developer",
  admin:      "Admin",
  sales:      "Sales",
  shipper:    "Shipper",
  accountant: "Accountant",
  viewer:     "Viewer",
  custom:     "Custom",
};

interface SidebarProps {
  embedded?: boolean;
}

export default function Sidebar({ embedded }: SidebarProps) {
  const [location] = useLocation();
  const { currentUser, setCurrentUser } = useRole();
  const role = (currentUser?.role ?? "viewer") as UserRole;

  const visibleGroups = navGroups
    .map(group => ({
      ...group,
      items: group.items.filter(item =>
        checkAccess(role, item.href, currentUser?.customPermissions)
      ),
    }))
    .filter(group => group.items.length > 0);

  const roleLabel = role === "custom"
    ? "Custom Role"
    : ROLE_LABEL[role];

  return (
    <div
      className="flex flex-col h-full w-full"
      style={{ background: "transparent" }}
    >
      {/* Logo + Brand */}
      <div
        className="flex items-center gap-3 px-5 py-5 flex-shrink-0"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
      >
        <img src={brandLogo} alt="Logo" className="w-9 h-9 object-contain flex-shrink-0" />
        <div className="min-w-0">
          <div className="text-[14px] font-black leading-none tracking-tight" style={{ color: "#ffffff" }}>
            Business Dashboard
          </div>
          <div className="text-[10px] mt-0.5 font-semibold tracking-wide uppercase" style={{ color: "rgba(255,255,255,0.38)" }}>
            Business Suite
          </div>
        </div>
      </div>

      {/* Nav groups */}
      <div className="flex-1 overflow-y-auto scrollbar-hide py-4 px-3 flex flex-col gap-1">
        {visibleGroups.map((group, gi) => (
          <div key={group.label} className={gi > 0 ? "mt-3" : ""}>
            <div
              className="text-[9.5px] font-black tracking-widest px-3 mb-1.5 uppercase select-none"
              style={{ color: "rgba(255,255,255,0.25)", letterSpacing: "0.12em" }}
            >
              {group.label}
            </div>
            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive = item.href === "/"
                ? location === "/"
                : location.startsWith(item.href);
              return (
                <Link key={item.href} href={item.href}>
                  <div
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-150 mb-0.5"
                    style={isActive ? {
                      background: "linear-gradient(135deg, rgba(59,130,246,0.25), rgba(37,99,235,0.18))",
                      border: "1px solid rgba(59,130,246,0.35)",
                      boxShadow: "0 2px 14px rgba(59,130,246,0.20)",
                      color: "#bfdbfe",
                    } : {
                      background: "transparent",
                      border: "1px solid transparent",
                      color: "rgba(255,255,255,0.50)",
                    }}
                    onMouseEnter={e => {
                      if (!isActive) {
                        const el = e.currentTarget as HTMLElement;
                        el.style.background = "rgba(255,255,255,0.07)";
                        el.style.color = "rgba(255,255,255,0.88)";
                        el.style.border = "1px solid rgba(255,255,255,0.10)";
                      }
                    }}
                    onMouseLeave={e => {
                      if (!isActive) {
                        const el = e.currentTarget as HTMLElement;
                        el.style.background = "transparent";
                        el.style.color = "rgba(255,255,255,0.50)";
                        el.style.border = "1px solid transparent";
                      }
                    }}
                  >
                    <Icon
                      size={14}
                      strokeWidth={isActive ? 2.5 : 2.0}
                      style={{ flexShrink: 0, color: isActive ? "#3b82f6" : "inherit" }}
                    />
                    <span
                      className="text-[12.5px] truncate leading-none"
                      style={{
                        fontWeight: isActive ? 800 : 600,
                        color: isActive ? "#dbeafe" : "inherit",
                      }}
                    >
                      {item.label}
                    </span>
                    {isActive && (
                      <div
                        className="ml-auto w-1 h-4 rounded-full flex-shrink-0"
                        style={{
                          background: "linear-gradient(180deg, #3b82f6, #2563eb)",
                          boxShadow: "0 0 8px rgba(59,130,246,0.70)",
                        }}
                      />
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        ))}
      </div>

      {/* User section */}
      <div
        className="flex-shrink-0 px-3 py-4"
        style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
      >
        {currentUser ? (
          <div
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all"
            style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.09)" }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.10)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.06)"; }}
          >
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[9px] font-black flex-shrink-0"
              style={{
                background: "linear-gradient(135deg, #3b82f6, #2563eb)",
                boxShadow: "0 2px 8px rgba(59,130,246,0.45)",
              }}
            >
              {(currentUser.name ?? currentUser.email).slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[12px] font-bold leading-none truncate" style={{ color: "rgba(255,255,255,0.92)" }}>
                {currentUser.name ?? currentUser.email}
              </div>
              <div className="text-[10px] mt-0.5 font-semibold" style={{ color: "rgba(255,255,255,0.38)" }}>
                {roleLabel}
              </div>
            </div>
            <button
              onClick={() => setCurrentUser(null)}
              title="Sign out"
              className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 transition-all"
              style={{ color: "rgba(255,255,255,0.28)" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#3b82f6"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.28)"; }}
            >
              <LogOut size={12} />
            </button>
          </div>
        ) : (
          <div className="px-3 py-2 text-[11px] font-semibold" style={{ color: "rgba(255,255,255,0.28)" }}>
            Not signed in
          </div>
        )}
      </div>
    </div>
  );
}
