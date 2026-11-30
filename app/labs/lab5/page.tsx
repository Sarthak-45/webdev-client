import HelloRoute from "./HelloRoute";
import Calculator from "./Calculator";
import Environment from "./Environment";
import PathParameters from "./PathParameters";
import QueryParameters from "./QueryParameters";
import WorkingWithRemoteObjects from "./WorkingWithRemoteObjects";
import WorkingWithRemoteArrays from "./WorkingWithRemoteArrays";
import HttpClient from "./HttpClient";
import WorkingWithBody from "./WorkingWithBody";
export default function Lab5() {
  return (
    <div id="wd-lab5">
      <h2>Lab 5</h2>
      <HelloRoute />
      <hr />
      <Calculator />
      <hr />
      <Environment />
      <hr />
      <PathParameters />
      <hr />
      <QueryParameters />
      <hr />
      <WorkingWithRemoteObjects />
      <hr />
      <WorkingWithRemoteArrays />
      <hr />
      <HttpClient />
      <hr />
      <WorkingWithBody />
    </div>
  );
}
