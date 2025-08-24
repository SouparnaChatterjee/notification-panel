import React, { createContext, useState, useEffect, useRef } from "react";

export const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const intervalRef = useRef(null);

  // Add a new notification
  const addNotification = () => {
    const id = Date.now();
    setNotifications((prev) => [
      { id, message: "You have a new message", read: false },
      ...prev,
    ]);
  };

  // Mark all as read
  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((notif) => ({ ...notif, read: true }))
    );
  };

  // Start interval on mount
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      addNotification();
    }, 5000);

    return () => clearInterval(intervalRef.current);
  }, []);

  // Stop notifications
  const stopNotifications = () => {
    clearInterval(intervalRef.current);
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        addNotification,
        markAllAsRead,
        stopNotifications,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};
