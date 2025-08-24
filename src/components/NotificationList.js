import React, { useContext } from "react";
import { NotificationContext } from "../NotificationContext";
import { Box, Text } from "@chakra-ui/react";

const NotificationList = () => {
  const { notifications } = useContext(NotificationContext);

  return (
    <Box p="4">
      {notifications.length === 0 && <Text>No notifications yet</Text>}
      {notifications.map((notif) => (
        <Box
          key={notif.id}
          p="2"
          mb="2"
          bg={notif.read ? "gray.200" : "yellow.200"}
          borderRadius="md"
        >
          <Text fontWeight={notif.read ? "normal" : "bold"}>
            {notif.message}
          </Text>
        </Box>
      ))}
    </Box>
  );
};

export default NotificationList;
