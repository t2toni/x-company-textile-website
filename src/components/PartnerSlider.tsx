import React, { useEffect, useRef, useState } from 'react';

export interface PartnerItem {
  src: string;
  alt?: string;
  tooltip?: string;
}

interface PartnerSliderProps {
  items: PartnerItem[];
}

export const PartnerSlider: React.FC<PartnerSliderProps> = ({ items }) => {
  const outerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(1140);
  const [visibleCount, setVisibleCount] = useState(6);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const updateLayout = () => {
      const w = window.innerWidth;
      if (w >= 1000) setVisibleCount(6);
      else if (w >= 600) setVisibleCount(3);
      else setVisibleCount(2);

      if (outerRef.current) {
        setContainerWidth(outerRef.current.clientWidth || 1140);
      }
    };
    updateLayout();
    window.addEventListener('resize', updateLayout);
    return () => window.removeEventListener('resize', updateLayout);
  }, []);

  const marginRight = 50;
  const itemWidth = (containerWidth - marginRight * (visibleCount - 1)) / visibleCount;
  const step = itemWidth + marginRight;
  const maxIndex = Math.max(0, items.length - visibleCount);

  useEffect(() => {
    if (items.length <= visibleCount) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(timer);
  }, [items.length, visibleCount, maxIndex]);

  const translateX = -(Math.min(index, maxIndex) * step);

  return (
    <div className="partner-area pt-70 pb-70">
      <div className="container">
        <div
          ref={outerRef}
          className="partner-wrapper partner-slider owl-carousel owl-theme owl-loaded owl-drag"
        >
          <div className="owl-stage-outer">
            <div
              className="owl-stage"
              style={{
                transform: `translate3d(${translateX}px, 0px, 0px)`,
                transition: 'all 0.45s ease',
                width: `${items.length * step}px`,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              {items.map((item, i) => (
                <div
                  key={`${item.src}-${i}`}
                  className="owl-item active"
                  style={{
                    width: `${itemWidth}px`,
                    marginRight: `${marginRight}px`,
                    flexShrink: 0,
                  }}
                >
                  {item.tooltip ? (
                    <div className="fancy-tooltip-wrap" data-tooltip={item.tooltip}>
                      <img src={item.src} alt={item.alt || 'thumb'} style={{ width: '100%' }} />
                    </div>
                  ) : (
                    <img src={item.src} alt={item.alt || 'thumb'} style={{ width: '100%' }} />
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="owl-nav disabled">
            <button type="button" role="presentation" className="owl-prev">
              <i className="icofont-long-arrow-left"></i>
            </button>
            <button type="button" role="presentation" className="owl-next">
              <i className="icofont-long-arrow-right"></i>
            </button>
          </div>
          <div className="owl-dots disabled"></div>
        </div>
      </div>
    </div>
  );
};
