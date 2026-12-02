import type { Geography, GeoType } from '@types';
import { TCDI_LOGO_URL } from '@consts';
import { useInView } from '@hooks/useInView';
import { formatDate } from '@utils';
import { MapPin } from 'lucide-react';
import { memo, useRef, useState } from 'react';
interface Props {
  id: string;
  title: string;
  agency: string;
  status: string;
  geoType: GeoType;
  publicationDate: string;
  abstract: string;
  thumbnailLink: string;
  geographies: Geography[];
  handleClick: (id: string) => void;
  handleGeoSelect: (id: string) => void;
  onProjectHover: (geographies: Geography[] | null) => void;
  onCsaHover: (id: string | null) => void;
  isHovered: boolean;
}

const borderColorMap: Record<GeoType, string> = {
  regional: 'border-l-regional',
  state: 'border-l-state',
  county: 'border-l-county',
  municipality: 'border-l-municipality',
  csa: 'border-l-csa',
};

const projectTypeText: Record<GeoType, string> = {
  regional: 'Regional Project',
  state: 'State Project',
  county: 'County Project',
  municipality: 'Municipal Project',
  csa: 'Custom Study Area',
};
const ProjectCard = (props: Props) => {
  const {
    id,
    title,
    agency,
    publicationDate,
    abstract,
    thumbnailLink,
    geoType,
    geographies,
    handleClick,
    handleGeoSelect,
    onProjectHover,
    onCsaHover,
  } = props;
  const titleRef = useRef<HTMLHeadingElement>(null);
  const { ref: thumbnailRef, isInView } = useInView<HTMLDivElement>();
  const [pinHovered, setPinHovered] = useState(false);

  const borderColor = borderColorMap[geoType];

  return (
    <div
      onClick={() => handleClick(id)}
      onMouseEnter={() =>
        geoType === 'csa' ? onCsaHover(id) : onProjectHover(geographies)
      }
      onMouseLeave={() =>
        geoType === 'csa' ? onCsaHover(null) : onProjectHover(null)
      }
      className={`flex border-l-6 ${borderColor} w-full min-w-0 shadow-[0px_2px_4px_0px_#0000004d] border-t border-dvrpc-gray-7 rounded p-2 hover:shadow-[0px_4px_8px_0px_#0000004d] transition-colors hover:cursor-pointer pr-4 dark:bg-card dark:border-r dark:border-b dark:border-t-dvrpc-gray-6 dark:border-r-dvrpc-gray-6 dark:border-b-dvrpc-gray-6 dark:hover:bg-dvrpc-gray-7 dark:hover:border-r-dvrpc-gray-5 dark:hover:border-b-dvrpc-gray-5 dark:hover:border-t-dvrpc-gray-5 dark:hover:shadow-[0px_4px_10px_0px_#00000080]`}
    >
      <div ref={thumbnailRef} className="w-54 h-42 bg-dvrpc-gray-7/40 dark:bg-dvrpc-gray-6/40">
        {isInView && (
          <img
            src={thumbnailLink?.trim() || TCDI_LOGO_URL}
            alt={`Thumbnail of ${title}`}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        )}
      </div>

      <div className="flex-1 relative ml-2 w-full">
        <div className="flex justify-between">
          <h3 ref={titleRef} className="text-lg line-clamp-2">
            {title}
          </h3>
          <button
            aria-label="zoom to project"
            onClick={(e) => {
              e.stopPropagation();
              handleGeoSelect(id);
            }}
            onMouseEnter={() => setPinHovered(true)}
            onMouseLeave={() => setPinHovered(false)}
            className="relative rounded-full transition-transform duration-150 hover:scale-110 hover:drop-shadow-md focus:outline-none"
          >
            <MapPin
              style={{
                color: pinHovered
                  ? 'var(--primary-hover)'
                  : 'var(--primary)',
              }}
              fill={pinHovered ? 'var(--primary-fill)' : 'none'}
            />
            <span
              role="tooltip"
              className={`pointer-events-none absolute top-full right-0 z-10 mt-1 rounded bg-tooltip px-2 py-1 text-xs whitespace-nowrap text-tooltip-foreground shadow-md transition-opacity duration-150 ${
                pinHovered ? 'opacity-100' : 'opacity-0'
              }`}
            >
              Zoom to project
            </span>
          </button>
        </div>
        <p className="italic line-clamp-1">{`${agency} - ${formatDate(publicationDate)}: ${projectTypeText[geoType]}`}</p>
        <p
          className="project-abstract line-clamp-4 mt-3"
          dangerouslySetInnerHTML={{ __html: abstract }}
        ></p>
      </div>
    </div>
  );
};

export const MemoizedProjectCard = memo(
  ProjectCard,
  (prev, next) => prev.id === next.id && prev.isHovered === next.isHovered
);
