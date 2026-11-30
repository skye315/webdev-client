import PathParameters from "./PathParameters";
import QueryParameters from "./QueryParameters";
import CalculatorNextWebApiClient from "./Calculator";
import HttpClient from "./HttpClient";
import HelloRoute from "./HelloRoute";
import WorkingWithRemoteArrays from "./WorkingWithRemoteArrays";
import WorkingWithRemoteArraysAsynchronously from "./WorkingWithRemoteArraysAsync";
import WorkingWithRemoteObjects from "./WorkingWithRemoteObjects";
import WorkingWithRemoteObjectsAsynchronously from "./WorkingWithRemoteObjectsAsync";

export default function Lab5() {
  const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
  return (
    <div id="wd-lab5">
      <h2>Lab 5</h2>
      <a id="wd-welcome-link" href={`${HTTP_SERVER}/lab5/welcome`}>
        Welcome
      </a>

      <PathParameters/>
      <QueryParameters/>
      <CalculatorNextWebApiClient />
      <WorkingWithRemoteObjects />
      <WorkingWithRemoteArrays />
      <HttpClient />
      <WorkingWithRemoteObjectsAsynchronously />
      <WorkingWithRemoteArraysAsynchronously />
      <HelloRoute />
    </div>
  );
}