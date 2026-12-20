"use client";

import { createContext, useContext, useState } from "react";

const UserSidebarContext = createContext(null);

export function UserSidebarProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <UserSidebarContext.Provider value={{ isOpen, setIsOpen }}>
      {children}
    </UserSidebarContext.Provider>
  );
}

export const useUserSidebar = () => useContext(UserSidebarContext);
