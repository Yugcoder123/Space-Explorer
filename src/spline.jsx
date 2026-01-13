import Spline from '@splinetool/react-spline';

export default function SplineScene() {
  return (
    <Spline scene="https://prod.spline.design/V8o0cyWGEvREob1M/scene.splinecode" 
        style={{
        position: "fixed",
        inset: 0,
        zIndex: -1
      }}/>
  );
}
