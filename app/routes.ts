import { appRouterStyle, nextRoutes } from "rr-next-routes/react-router";

export default nextRoutes({
  ...appRouterStyle,
  folderName: "routes",
  print: "no",
  routeFileNameOnly: true
});