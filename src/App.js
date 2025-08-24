import React from "react";
import { ChakraProvider, Box, Heading } from "@chakra-ui/react";
import { NotificationProvider } from "./NotificationContext";
import NotificationList from "./components/NotificationList";
import ControlButtons from "./components/ControlButtons";

function App() {
  return (
    <ChakraProvider>
      <NotificationProvider>
        <Box maxW="600px" mx="auto" mt="4">
          <Heading mb="4">Real-Time Notification Panel</Heading>
          <ControlButtons />
          <NotificationList />
        </Box>
      </NotificationProvider>
    </ChakraProvider>
  );
}

export default App;
