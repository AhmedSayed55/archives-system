import { Navigate, createBrowserRouter } from "react-router-dom";
import { App } from "./App";
import { AuthGuard } from "./guards/auth-guard";
import { Login } from "./pages/auth/login";
import { Home } from "./pages/Home/home";
import { Mokatbat } from "./pages/mokatbat/mokatbat";
import { ElMakzan } from "./pages/elmakzan/elmakzan";
import { Paper } from "./pages/paper/paper";
import { Habarat } from "./pages/habarat/habarat";
import { AddPaper } from "./pages/paper/add-paper";
import { AddHabara } from "./pages/habarat/add-habara";
import { HesabElsanf } from "./pages/hesab-Elsanf/hesabElsanf";
import { AddHesabSanf } from "./pages/hesab-Elsanf/add-hesab-sanf";
import { ElOhda } from "./pages/elOhda/elohda";
import { MorfakGeneral } from "./pages/hesab-Elsanf/morfakGeneral";
import { ElOhdaKiada } from "./pages/elOhdaKiada/elOhdaKiada";
import { HesabElsanfKamel } from "./pages/elOhdaKiada/hesabElsanfKamel";
import { AddElOhdaElKamlaKiada } from "./pages/elOhdaKiada/CreateElOhdaElKamlaKiada";
import { ElOhdaElKamlaKiadaMoshtarayat } from "./pages/elOhdaKiada/ElOhdaElKamlaKiadaMoshtarayat";
import { ElOhdaElKamlaKiadaHesabSanf } from "./pages/elOhdaKiada/ElOhdaElKamlaKiadaHesabSanf";
import { ElOhdaKiadaStrategy } from "./pages/elOhdaStrategy/elOhdaKiadaStrategy";
import { HesabElsanfKamelStrategy } from "./pages/elOhdaStrategy/hesabElsanfKamelStrategy";
import { ElOhdaElKamlaKiadaStrategyMoshtarayat } from "./pages/elOhdaStrategy/ElOhdaElKamlaKiadaStrategyMoshtarayat";
import { AddElOhdaElKamlaKiadaStrategy } from "./pages/elOhdaStrategy/CreateElOhdaElKamlaKiadaStrategy";
import { ElOhdaElKamlaKiadaStrategyHesabSanf } from "./pages/elOhdaStrategy/ElOhdaElKamlaKiadaHesabSanfStrategy";
import Habara2055type from "./pages/habarat/habara2055type";
import Habara3005type from "./pages/habarat/habara3005type"
import Habara3015type from "./pages/habarat/habara3015type"
import Habara3320type from "./pages/habarat/habara3320type"
import Habara5722type from "./pages/habarat/habara5722type"
import Habara4318type from "./pages/habarat/habara4318type"
import HabaraRedtype from "./pages/habarat/habaraRedtype"
import HabaraYellowtype from "./pages/habarat/habaraYellowtype"
import HabaraBlacktype from "./pages/habarat/habaraBlacktype"
import HabaraBluetype from "./pages/habarat/habaraBluetype"
import PapersType from "./pages/paper/paperType";
import { MokatbatInternal } from "./pages/mokatbat/mokatbatInternal";
import { MokatbatExternal } from "./pages/mokatbat/mokatbatExternal";
import { MokatabatSaderaInternal } from "./pages/mokatbat/mokatabatSaderaInternal";
import { MokatabatWaredaInternal } from "./pages/mokatbat/mokatabatWaredaInternal";
import { MokatabatSaderaExternal } from "./pages/mokatbat/mokatabatSaderaExternal";
import { MokatabatWaredaExternal } from "./pages/mokatbat/mokatabatWaredaExternal";
import { CreateMokatbatWaredaInternal } from "./pages/mokatbat/createMokatbatWaredaInternal";
import { CreateMokatbatSaderaInternal } from "./pages/mokatbat/createMokatbatSaderaInternal";
import { CreateMokatbatSaderaExternal } from "./pages/mokatbat/createMokatbatSaderaExternal";
import { CreateMokatbatWaredaExternal } from "./pages/mokatbat/createMokatbatWaredaExternal";
import { Users } from "./pages/users/users";
import { CreateUser } from "./pages/users/CreateUser";
import { UpdateUser } from "./pages/users/updateUser";
import { MokatabatWaredaInternalImages } from "./pages/mokatbat/MokatabatWaredaInternalImages";
import { MokatabatWaredaExternalImages } from "./pages/mokatbat/MokatabatWaredaExternalImages";
import { MokatabatSaderaInternalImages } from "./pages/mokatbat/MokatabatSaderaaInternalImages";
import { MokatabatSaderaExternalImages } from "./pages/mokatbat/MokatabatSaderaExternalImages";

export const routes = createBrowserRouter([
  {
    path: "",
    element: <App />,
    children: [
      {
        path: "",
        element: <Login />,
      },
      {
        element: <AuthGuard roles={["Admin", "Member"]} />,
        children: [
          {
            path: "/HomePage",
            element: <Home />,
          },
          {
            path: "/mokatbat",
            element: <Mokatbat />,
          },
          {
            path: "/mokatbatSadera",
            element: <Mokatbat />,
          },
          {
            path: "/mokatbatWareda",
            element: <Mokatbat />,
          },
          {
            path: "/ohda",
            element: <Home />,
          },
          {
            path: "/hesabElSanf",
            element: <HesabElsanf />,
          },
          {
            path: "/add-hesabSanf",
            element: <AddHesabSanf />,
          },
          {
            path: "/add-morfakGeneral",
            element: <MorfakGeneral />,
          },
          {
            path: "/ElKiada",
            element: <Home />,
          },
          {
            path: "/KiadaMoshtarayat",
            element: <Home />,
          },
          {
            path: "/KiadaHesabElSanf",
            element: <Home />,
          },
          {
            path: "/KiadahesabElSanfKamel",
            element: <Home />,
          },
          {
            path: "/ElkiadaStrategy",
            element: <Home />,
          },
          {
            path: "/KiadaMoshtarayatStrategy",
            element: <Home />,
          },
          {
            path: "/KiadaHesabElSanfStrategy",
            element: <Home />,
          },
          {
            path: "/KiadahesabElSanfKamelStrategy",
            element: <Home />,
          },
          {
            path: "/elMakzan",
            element: <ElMakzan />,
          },
          {
            path: "/elOhda",
            element: <ElOhda />,
          },
          {
            path: "/elOhdaKiada",
            element: <ElOhdaKiada />,
          },
          {
            path: "/hesabElSanfKamel",
            element: <HesabElsanfKamel />,
          },
          {
            path: "/moshtarayat",
            element: <ElOhdaElKamlaKiadaMoshtarayat />,
          },
          {
            path: "/elOhdaKiadaHesabSanf",
            element: <ElOhdaElKamlaKiadaHesabSanf />,
          },
          {
            path: "/addElOhdaElKamlaKiada",
            element: <AddElOhdaElKamlaKiada />,
          },
          {
            path: "/elOhdaKiadaStrategy",
            element: <ElOhdaKiadaStrategy />,
          },
          {
            path: "/hesabElSanfKamelStrategy",
            element: <HesabElsanfKamelStrategy />,
          },
          {
            path: "/moshtarayatStrategy",
            element: <ElOhdaElKamlaKiadaStrategyMoshtarayat />,
          },
          {
            path: "/elOhdaKiadaHesabSanfStrategy",
            element: <ElOhdaElKamlaKiadaStrategyHesabSanf />,
          },
          {
            path: "/addElOhdaElKamlaKiadaStrategy",
            element: <AddElOhdaElKamlaKiadaStrategy />,
          },
          {
            path: "/paper",
            element: <Paper />,
          },
          {
            path: "/add-paper",
            element: <AddPaper />,
          },
          {
            path: "/habarat",
            element: <Habarat />,
          },
          {
            path: "/add-habara",
            element: <AddHabara />,
          },
          {
            path: "/habara2055type",
            element: <Habara2055type />,
          },
          {
            path: "/habara3005type",
            element: <Habara3005type />,
          }, {
            path: "/habara3015type",
            element: <Habara3015type />,
          }, {
            path: "/habara3320type",
            element: <Habara3320type />,
          }, {
            path: "/habara5722type",
            element: <Habara5722type />,
          }, {
            path: "/habara4318type",
            element: <Habara4318type />,
          }, {
            path: "/habara2055type",
            element: <Habara2055type />,
          }, {
            path: "/habaraRedtype",
            element: <HabaraRedtype />,
          }, {
            path: "/habaraYellowtype",
            element: <HabaraYellowtype />,
          }, {
            path: "/habaraBluetype",
            element: <HabaraBluetype />,
          },
          {
            path: "/habaraBlacktype",
            element: <HabaraBlacktype />,
          },
          {
            path: "/PapersType",
            element: <PapersType />,
          },
          {
            path: "/mokatbatInternal",
            element: <MokatbatInternal />,
          },
          {
            path: "/mokatbatExternal",
            element: <MokatbatExternal />,
          },
          {
            path: "/mkatabatSaderaInternal",
            element: <MokatabatSaderaInternal />,
          },
          {
            path: "/mkatabatWaredaInternal",
            element: <MokatabatWaredaInternal />,
          },
          {
            path: "/mkatabatWaredaInternalImages/:id",
            element: <MokatabatWaredaInternalImages />,
          },
          {
            path: "/mkatabatWaredaExternalImages/:id",
            element: <MokatabatWaredaExternalImages />,
          },
          {
            path: "/mkatabatSaderaInternalImages/:id",
            element: <MokatabatSaderaInternalImages />,
          },
          {
            path: "/mkatabatSaderaExternalImages/:id",
            element: <MokatabatSaderaExternalImages />,
          },
          {
            path: "/mkatabatSaderaExternal",
            element: <MokatabatSaderaExternal />,
          },
          {
            path: "/mkatabatWaredaExternal",
            element: <MokatabatWaredaExternal />,
          },
          {
            path: "/createMokatbatWaredaInternal",
            element: <CreateMokatbatWaredaInternal />,
          },
          {
            path: "/createMokatbatSaderaInternal",
            element: <CreateMokatbatSaderaInternal />,
          },
          {
            path: "/createMokatbatSaderaExternal",
            element: <CreateMokatbatSaderaExternal />,
          },
          {
            path: "/createMokatbatWaredaExternal",
            element: <CreateMokatbatWaredaExternal />,
          },
          {
            path: "/users",
            element: <Users />,
          },
          {
            path: "/createUser",
            element: <CreateUser />,
          },
          {
            path: "/updateUser/:id",
            element: <UpdateUser />,
          },
        ]
      },

      {
        path: "*",
        element: <Navigate to={"/"} />,
      },
    ],
  },
]);
