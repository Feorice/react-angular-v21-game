import type { Destination } from '../utility/interfaces';

interface DestinationHotspotProps {
  destinations: Destination[];
  activeDestinationId?: string;
  dimensions: { height: number; width: number };
  show: boolean;
}

const DestinationHotspot = ({
  destinations,
  activeDestinationId,
  dimensions,
  show,
}: DestinationHotspotProps) => {
  return destinations.map((dest) => (
    <div
      key={dest.id}
      className={`destination-hotspot ${activeDestinationId === dest.id && show ? 'glowing' : null}`}
      style={{
        left: dest.position.x * (dimensions.width || 0),
        top: dest.position.y * (dimensions.height || 0),
      }}
    ></div>
  ));
};

export default DestinationHotspot;
