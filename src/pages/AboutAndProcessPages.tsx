import React from 'react';
import { Breadcrumb } from '../components/Breadcrumb';

interface TwoColumnPageProps {
  breadcrumbTitle: string;
  breadcrumbActive: string;
  breadcrumbBg: string;
  imageSrc: string;
  imageStyle?: React.CSSProperties;
  tagline?: string;
  heading?: React.ReactNode;
  headingTag?: 'h2' | 'h3';
  stageHeader?: string;
  sections?: Array<{
    subtitleHighlight: string;
    subtitleRest: string;
    paragraphs: string[];
  }>;
  paragraphs?: string[];
}

const TwoColumnPage: React.FC<TwoColumnPageProps> = ({
  breadcrumbTitle,
  breadcrumbActive,
  breadcrumbBg,
  imageSrc,
  imageStyle,
  tagline,
  heading,
  headingTag = 'h2',
  stageHeader,
  sections,
  paragraphs,
}) => {
  return (
    <main className="main">
      <Breadcrumb
        title={breadcrumbTitle}
        activeLabel={breadcrumbActive}
        bgImage={breadcrumbBg}
      />
      <div className="about-area py-120">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="about-left">
                <div className="about-img">
                  <img className="about-img-1" src={imageSrc} alt="" style={imageStyle} />
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="about-right">
                {tagline && (
                  <div className="site-heading mb-3">
                    <span className="site-title-tagline">{tagline}</span>
                    {headingTag === 'h3' ? (
                      <h3 className="site-title">{heading}</h3>
                    ) : (
                      <h2 className="site-title">{heading}</h2>
                    )}
                  </div>
                )}
                {stageHeader && <h4 className="about-h4">{stageHeader}</h4>}
                {paragraphs?.map((text, idx) => (
                  <p className="about-text" key={idx}>
                    {text}
                  </p>
                ))}
                {sections?.map((sec, idx) => (
                  <React.Fragment key={idx}>
                    <h5 className="about-h5">
                      <span>{sec.subtitleHighlight}</span>
                      {sec.subtitleRest}
                    </h5>
                    {sec.paragraphs.map((p, pidx) => (
                      <p className="about-text" key={pidx}>
                        {p}
                      </p>
                    ))}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export const CompanyInBriefPage: React.FC = () => (
  <TwoColumnPage
    breadcrumbTitle="COMPANY IN BRIEF"
    breadcrumbActive="company brief"
    breadcrumbBg="/assets/img/breadcrumb/1.jpg"
    imageSrc="/assets/img/about/a1.jpg"
    tagline="Company in brief"
    heading={
      <>
        The story of <span>{'\u00a0'}true color of melange</span>
      </>
    }
    paragraphs={[
      'X Company produces quality color melange yarn for hosiery, woven, and home textile applications. Our focus is on providing dependable yarn quality, versatile shade options, and attentive customer support.',
      'Combining careful fiber selection with modern spinning workflows, X Company delivers melange yarn tailored to varied count, shade, and order volume requirements for apparel and textile manufacturers.',
      'Based at Company Address, India, X Company emphasizes clean production practices, consistent color blending, and structured quality checks across spinning and dyeing stages.',
    ]}
  />
);

export const ChairmanPage: React.FC = () => (
  <TwoColumnPage
    breadcrumbTitle="OWNER 1'S MESSAGE"
    breadcrumbActive="owner 1 message"
    breadcrumbBg="/assets/img/breadcrumb/2.jpg"
    imageSrc="/assets/img/about/owner1.jpg"
    tagline="OWNER 1'S MESSAGE"
    heading={
      <>
        <span>Owner 1</span> Owner &amp; Director
      </>
    }
    paragraphs={[
      'X Company was established with a clear goal: to produce reliable color melange yarn for garment makers and textile manufacturers across diverse markets. Through modern equipment and a dedicated workforce, X Company continues to prioritize consistent standards at every stage.',
      'We remain focused on continuous improvement in color matching, yarn strength, and sustainable production workflows.',
      'Our commitment to product quality and responsive customer service guides every partnership we build.',
    ]}
  />
);

export const MdSaysPage: React.FC = () => (
  <TwoColumnPage
    breadcrumbTitle="OWNER 2'S MESSAGE"
    breadcrumbActive="owner 2 message"
    breadcrumbBg="/assets/img/breadcrumb/2.jpg"
    imageSrc="/assets/img/about/owner2.jpg"
    tagline="OWNER 2'S MESSAGE"
    heading={
      <>
        <span>Owner 2,</span> Owner &amp; Managing Director
      </>
    }
    paragraphs={[
      'At X Company, steady progress comes from disciplined craftsmanship and a shared focus on delivering dependable value to every customer.',
      'Our operations bring together knitting, weaving, and color melange yarn capabilities across a wide range of shades and fiber blends. Through ongoing process upgrades and teamwork, we support apparel and home textile producers with consistent quality.',
      'X Company looks ahead to expanding our shade library and serving partners with reliability and care.',
    ]}
  />
);

export const JoinMdConveysPage: React.FC = () => (
  <TwoColumnPage
    breadcrumbTitle="LEADERSHIP VISION"
    breadcrumbActive="leadership vision"
    breadcrumbBg="/assets/img/breadcrumb/2.jpg"
    imageSrc="/assets/img/about/owner2.jpg"
    tagline="LEADERSHIP VISION"
    heading={
      <>
        <span>X Company, </span>Leadership Team
      </>
    }
    paragraphs={[
      'Excellence in textile manufacturing requires continuous attention to detail at every step of production.',
      'At X Company, Owner 1 and Owner 2 guide our teams to maintain reliability and consistency in color melange yarn production, matching customer specifications and delivery schedules.',
      'By pairing careful dye and fiber selection with structured quality control, X Company strives to deliver dependable performance across every lot.',
    ]}
  />
);

export const CompanyHighlightsPage: React.FC = () => (
  <TwoColumnPage
    breadcrumbTitle="COMPANY HIGHLIGHTS"
    breadcrumbActive="Company highlights"
    breadcrumbBg="/assets/img/breadcrumb/3.jpg"
    imageSrc="/assets/img/about/company.jpg"
    tagline="COMPANY HIGHLIGHTS"
    headingTag="h3"
    heading={<span>Quick points to reveal</span>}
    paragraphs={[
      'To maintain reliable standards, X Company operates an in-house testing lab equipped with modern inspection instruments.',
      'Shade fastness and yarn strength parameters are verified against customer specifications prior to bulk dispatch.',
      'Automated color dispensing and controlled sample dyeing lines allow rapid shade trials and precision fiber weighing before full-scale spinning.',
      'With flexible order sizes, competitive lead times, and a broad color melange catalog for knitting and weaving, X Company supports seasonal textile collections year-round.',
    ]}
  />
);

export const PreparatoryPage: React.FC = () => (
  <TwoColumnPage
    breadcrumbTitle="Stage - Preparatory"
    breadcrumbActive="Preparatory"
    breadcrumbBg="/assets/img/breadcrumb/5.jpg"
    imageSrc="/assets/img/process/prepratory.png"
    stageHeader="1. Stage - Preparatory"
    sections={[
      {
        subtitleHighlight: '  Raw materials to stock',
        subtitleRest: ' (Process Stage - Preparatory)',
        paragraphs: [
          'In our storage facility housing raw cotton, dyed cotton, and synthetic fibers, structured weighing and barcoding help organize raw materials in an orderly layout.',
        ],
      },
      {
        subtitleHighlight: ' Stock Identification & Matching ',
        subtitleRest: '(Process Stage - Preparatory)',
        paragraphs: [
          'The Web Matching area is where the exact shade requested by the customer is formulated using balanced combinations of dyed and natural fibers.',
        ],
      },
      {
        subtitleHighlight: '  Mixing & Blowing',
        subtitleRest: ' (Process Stage - Preparatory)',
        paragraphs: [
          'Selected fiber batches move to the Mixing Department to create uniform, vibrant color blends.',
          'Inside the Blow Room, mixed fibers pass through lap and chute feeding machines for further blending, opening, and cleaning with continuous waste evacuation.',
        ],
      },
    ]}
  />
);

export const ProcessingStagePage: React.FC = () => (
  <TwoColumnPage
    breadcrumbTitle=" Processing Stage"
    breadcrumbActive="Processing-stage"
    breadcrumbBg="/assets/img/breadcrumb/6.jpg"
    imageSrc="/assets/img/process/process-stage.jpg"
    imageStyle={{ height: '374px', objectFit: 'cover' }}
    stageHeader="2. Stage -  Processing Stage"
    sections={[
      {
        subtitleHighlight: '  Carding',
        subtitleRest: '(Lap form to Sliver form)',
        paragraphs: [
          'The Carding Room, equipped with autoleveller and high-production carding machines, ensures thorough fiber cleaning and nep removal.',
          'Waste extraction is handled through an automated waste collection system.',
        ],
      },
      {
        subtitleHighlight: ' Drawing & Matching ',
        subtitleRest: '(Silver form to Roving Bobin form)',
        paragraphs: [
          'The Drawing Department uses autoleveller drawing machines where multiple ends of carded or combed sliver are blended.',
          'This produces draw frame sliver with improved evenness following drafting and fiber parallelization.',
          'Next, the draw frame sliver is fed into Simplex machines designed to accommodate varied production volumes.',
          'Here the slivers are drafted and converted into Roving Bobbin form.',
        ],
      },
    ]}
  />
);

export const FinishingStagePage: React.FC = () => (
  <TwoColumnPage
    breadcrumbTitle=" FINISHING STAGE"
    breadcrumbActive="Finishing stage"
    breadcrumbBg="/assets/img/breadcrumb/7.jpg"
    imageSrc="/assets/img/process/finish-stage.jpg"
    stageHeader="3. STAGE - FINISHING STAGE"
    sections={[
      {
        subtitleHighlight: '  Spinning dept',
        subtitleRest: '(Bobin to Cop form)',
        paragraphs: [
          'The Spinning Department features specialized configurations to produce fancy yarns including Neps, Grindle, and Slub yarn.',
          'As the Roving bobbin is fed, it is drafted, twisted, and wound into cop form ready for inspection and packing.',
        ],
      },
    ]}
  />
);
