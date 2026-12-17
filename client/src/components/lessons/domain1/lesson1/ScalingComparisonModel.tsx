import '../../../../styles/scaling-animations.css';
import '../../../../styles/well-architected.css';
import { HorizontalScalingPanel } from './HorizontalScalingPanel';
import { VerticalScalingPanel } from './VerticalScalingPanel';

// Interactive side-by-side scaling visual comparing Vertical (grow) vs Horizontal (reproduce).
export function ScalingComparisonModel() {
  return (
    <div className="my-6 rounded-[8px] border border-[#d5dbdb] bg-[#f7f8f9] p-5">
      <h2 className="text-base font-bold text-[#16191f]">Vertical vs. Horizontal Scaling</h2>

      <div className="mt-4 grid items-start gap-4 lg:grid-cols-2">
        <VerticalScalingPanel />
        <HorizontalScalingPanel />
      </div>

      <div className="mt-4 rounded-[6px] border border-[#d5dbdb] bg-white px-4 py-3.5">
        <p className="text-xs leading-relaxed text-[#16191f]">
          <strong>Cheat Code:</strong> Vertical Scaling is best for testing, prototypes, and startups (small to medium
          systems) because it needs minimal setup and is easy to manage. Horizontal Scaling is best for production and
          large enterprise systems because it keeps multiple live servers running (so if one server crashes, the others
          keep your app online) and handles much higher traffic growth.
        </p>
      </div>
    </div>
  );
}
