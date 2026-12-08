import { CSSProperties, ReactNode } from 'react';

type Props = {
  id: number;
  top: number;
  left: number;
  index: number;
  rotate: number;
  src: string;
  children: ReactNode;
};

const Polaroid = ({ top, left, index, rotate, src, children }: Props) => {
  const styles = {
    '--top': `${top}%`,
    '--left': `${left}%`,
    '--z': index,
    '--rot': `${rotate}deg`,
  } as CSSProperties;
  const isVideo = /\.(mp4|webm|ogg)(\?.*)?$/i.test(src);

  return (
    <div className="polaroid bg-white shadow-2xl" style={styles}>
      {isVideo ? (
        <video
          src={src}
          className="polaroid-media"
          autoPlay
          loop
          muted
          playsInline
        />
      ) : (
        <img src={src} alt="" className="polaroid-media" />
      )}
      <div className="caption">{children}</div>
    </div>
  );
};
export default Polaroid;
