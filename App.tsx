import { StatusBar } from "react-native";
import { Routes } from "./src/routes";
import { Images } from "./src/screens/Images";
import { HookUseEffect } from "./src/screens/HookUseEffect";
import { AsyncStorageExample } from "./src/screens/AssyncStorage";
import { Teclado } from "./src/screens/Teclado";

export default function App() {
  return (
    <>
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent
      />
      {/*  <AsyncStorageExample /> */}

      {/* <Images /> */}
      {/*  <HookUseEffect /> */}
      <Routes />
     {/*  <Teclado/> */}
    </>
  );
}
