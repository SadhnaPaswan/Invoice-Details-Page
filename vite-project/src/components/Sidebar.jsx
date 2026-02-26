import { NavLink } from "react-router-dom"

const Sidebar = () => {
  const menuItems = [
    { name: "Dashboard",path: "/" },
    { name: "Archive", path: "/Archive" },
     { name: "Invoices", path: "/invoices/:id" }, 
    { name: "Transactions", path: "/transactions" },
    { name: "My Wallet", path: "/wallet" },
    { name: "Reports", path: "/reports" },
   
   
    { name: "Settings", path: "/settings" },
    { name: "Help", path: "/help" },
    
  ]

  return (
    <div className="h-screen w-64 bg-gray-900 text-gray-200 flex flex-col fixed left-0 top-0">
      
      
      <div className="p-6 text-2xl font-bold text-white border-b border-gray-800">
        Finance<span className="text-indigo-500">Pro</span>
      </div>

      
      <div className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `block px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? "bg-indigo-600 text-white"
                  : "hover:bg-gray-800 hover:text-white"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </div>

     
      <div className="p-4 border-t border-gray-800 text-sm text-gray-400">
        © 2026 FinancePro
      </div>
    </div>
  )
}

export default Sidebar