import { useEffect, useState } from "react";
import * as client from "./client";
export default function HelloRoute() {
const [hello, setHello] = useState<{ message?: string }>({});
useEffect(() => {
  client.fetchHello().then(setHello);
}, []);
}
