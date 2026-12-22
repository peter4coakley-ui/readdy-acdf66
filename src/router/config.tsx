import type { RouteObject } from "react-router-dom";
import NotFound from "@/pages/NotFound";
import Home from "@/pages/home/page";
import FAQ from "@/pages/faq/page";
import Blog from "@/pages/blog/page";
import PaverPatios from "@/pages/paver-patios/page";
import RetainingWalls from "@/pages/retaining-walls/page";
import LandscapeDesign from "@/pages/landscape-design/page";
import HardscapingCostPost from "@/pages/blog/hardscaping-cost-massachusetts/page";
import PaverPatioCostPost from "@/pages/blog/paver-patio-cost-lynn-ma/page";
import RetainingWallCostPost from "@/pages/blog/retaining-wall-cost-lynn-ma/page";
import LandscapeDesignIdeasPost from "@/pages/blog/landscape-design-ideas-small-yards/page";
import LandscapingCostPost from "@/pages/blog/landscaping-cost-lynn-ma/page";
import PaverPatioVsConcretePost from "@/pages/blog/paver-patio-vs-concrete/page";
import OutdoorKitchenCostPost from "@/pages/blog/outdoor-kitchen-cost-massachusetts/page";
import YardDrainagePost from "@/pages/blog/yard-drainage-solutions-massachusetts/page";
import RetainingWallCostMaPost from "@/pages/blog/retaining-wall-cost-massachusetts/page";
import PaverDrivewayVsAsphaltPost from "@/pages/blog/paver-driveway-vs-asphalt-massachusetts/page";
import BackyardFirePitPost from "@/pages/blog/backyard-fire-pit-massachusetts/page";
import PaverWalkwayCostMaPost from "@/pages/blog/paver-walkway-cost-massachusetts/page";
import RetainingWallPermitMaPost from "@/pages/blog/retaining-wall-permit-massachusetts/page";
import InstallPaversWinterPost from "@/pages/blog/install-pavers-winter-massachusetts/page";
import HowLongPaverPatioLastPost from "@/pages/blog/how-long-does-paver-patio-last-massachusetts/page";
import HardscapingContractorQuestionsPost from "@/pages/blog/questions-to-ask-hardscaping-contractor-massachusetts/page";
import PaverPatioMaintenancePost from "@/pages/blog/paver-patio-maintenance-massachusetts/page";
import HowLongRetainingWallLastPost from "@/pages/blog/how-long-does-retaining-wall-last-massachusetts/page";
import PaverPatioBasePrepPost from "@/pages/blog/paver-patio-base-preparation-massachusetts/page";
import HowLongHardscapingTakePost from "@/pages/blog/how-long-does-hardscaping-take-massachusetts/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/faq",
    element: <FAQ />,
  },
  {
    path: "/paver-patios",
    element: <PaverPatios />,
  },
  {
    path: "/retaining-walls",
    element: <RetainingWalls />,
  },
  {
    path: "/landscape-design",
    element: <LandscapeDesign />,
  },
  {
    path: "/blog",
    element: <Blog />,
  },
  {
    path: "/blog/hardscaping-cost-massachusetts",
    element: <HardscapingCostPost />,
  },
  {
    path: "/blog/paver-patio-cost-lynn-ma",
    element: <PaverPatioCostPost />,
  },
  {
    path: "/blog/retaining-wall-cost-lynn-ma",
    element: <RetainingWallCostPost />,
  },
  {
    path: "/blog/landscape-design-ideas-small-yards",
    element: <LandscapeDesignIdeasPost />,
  },
  {
    path: "/blog/landscaping-cost-lynn-ma",
    element: <LandscapingCostPost />,
  },
  {
    path: "/blog/paver-patio-vs-concrete",
    element: <PaverPatioVsConcretePost />,
  },
  {
    path: "/blog/outdoor-kitchen-cost-massachusetts",
    element: <OutdoorKitchenCostPost />,
  },
  {
    path: "/blog/yard-drainage-solutions-massachusetts",
    element: <YardDrainagePost />,
  },
  {
    path: "/blog/retaining-wall-cost-massachusetts",
    element: <RetainingWallCostMaPost />,
  },
  {
    path: "/blog/paver-driveway-vs-asphalt-massachusetts",
    element: <PaverDrivewayVsAsphaltPost />,
  },
  {
    path: "/blog/backyard-fire-pit-massachusetts",
    element: <BackyardFirePitPost />,
  },
  {
    path: "/blog/paver-walkway-cost-massachusetts",
    element: <PaverWalkwayCostMaPost />,
  },
  {
    path: "/blog/retaining-wall-permit-massachusetts",
    element: <RetainingWallPermitMaPost />,
  },
  {
    path: "/blog/install-pavers-winter-massachusetts",
    element: <InstallPaversWinterPost />,
  },
  {
    path: "/blog/how-long-does-paver-patio-last-massachusetts",
    element: <HowLongPaverPatioLastPost />,
  },
  {
    path: "/blog/questions-to-ask-hardscaping-contractor-massachusetts",
    element: <HardscapingContractorQuestionsPost />,
  },
  {
    path: "/blog/paver-patio-maintenance-massachusetts",
    element: <PaverPatioMaintenancePost />,
  },
  {
    path: "/blog/how-long-does-retaining-wall-last-massachusetts",
    element: <HowLongRetainingWallLastPost />,
  },
  {
    path: "/blog/paver-patio-base-preparation-massachusetts",
    element: <PaverPatioBasePrepPost />,
  },
  {
    path: "/blog/how-long-does-hardscaping-take-massachusetts",
    element: <HowLongHardscapingTakePost />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;