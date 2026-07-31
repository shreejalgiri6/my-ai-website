"use client";

import PlayheadBar from "./PlayheadBar";
import Scene0NewProject from "./scenes/Scene0NewProject";
import Scene1MediaBin from "./scenes/Scene1MediaBin";
import Scene2VideoEdit from "./scenes/Scene2VideoEdit";
import Scene3Razor from "./scenes/Scene3Razor";
import Scene4GraphicDesign from "./scenes/Scene4GraphicDesign";
import SceneKineticStatement from "./scenes/SceneKineticStatement";
import Scene5Multicam from "./scenes/Scene5Multicam";
import Scene6Robotics from "./scenes/Scene6Robotics";
import Scene7Render from "./scenes/Scene7Render";
import Scene8Exports from "./scenes/Scene8Exports";
import Scene9EndOfTimeline from "./scenes/Scene9EndOfTimeline";

export default function PlayheadExperience() {
  return (
    <>
      <PlayheadBar rootId="playhead-root" active />
      <div id="playhead-root" className="pt-8 md:pt-10">
        <Scene0NewProject />
        <Scene1MediaBin />
        <Scene2VideoEdit />
        <Scene3Razor />
        <Scene4GraphicDesign />
        <SceneKineticStatement />
        <Scene5Multicam />
        <Scene6Robotics />
        <Scene7Render />
        <Scene8Exports />
        <Scene9EndOfTimeline />
      </div>
    </>
  );
}
