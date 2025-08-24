import React, { useContext } from "react";
import { NotificationContext } from "../NotificationContext";
import { Button, HStack } from "@chakra-ui/react";

const ControlButtons = () => {
  const { markAllAsRead, stopNotifications } = useContext(NotificationContext);

  return (
    <HStack spacing="4" p="4">
      <Button colorScheme="teal" onClick={markAllAsRead}>
        Mark All as Read
      </Button>
      <Button colorScheme="red" onClick={stopNotifications}>
        Stop Notifications
      </Button>
    </HStack>
  );
};

export default ControlButtons;
