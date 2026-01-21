import "./index.css";
import { Composition } from "remotion";
import { HelloWorld, myCompSchema } from "./HelloWorld";
import { LaunchVideo } from "./LaunchVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* NDLE Launch Video - 1280x1000px, 18 seconds */}
      <Composition
        id="LaunchVideo"
        component={LaunchVideo}
        durationInFrames={545}
        fps={30}
        width={1280}
        height={1000}
      />

      {/* Keep original HelloWorld for reference */}
      <Composition
        id="HelloWorld"
        component={HelloWorld}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        schema={myCompSchema}
        defaultProps={{
          titleText: "Welcome to Remotion",
          titleColor: "#000000",
          logoColor1: "#91EAE4",
          logoColor2: "#86A8E7",
        }}
      />
    </>
  );
};
