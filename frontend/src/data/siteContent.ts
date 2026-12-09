/**
 * SITE CONTENT CONFIGURATION
 * 
 * Edit this file to update text, team members, study area information,
 * workflow details, and links across the entire landing page.
 */

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  initials: string;
  bio: string;
  avatarUrl?: string; // Optional image URL if replacing the abstract monogram
}

export interface WorkflowStage {
  step: string;
  title: string;
  description: string;
  technicalDetails: string[];
  satelliteBand?: string;
}

export interface Objective {
  id: string;
  number: string;
  title: string;
  description: string;
  focusArea: string;
}

export interface Technology {
  name: string;
  category: string;
  description: string;
  roleInProject: string;
}

export interface ProjectStatusItem {
  phase: string;
  title: string;
  status: 'In Progress' | 'Planned' | 'Under Review' | 'Done';
  note: string;
}

export const SITE_CONFIG = {
  brand: {
    name: 'TERRA / AI',
    tagline: 'Remote Sensing & Environmental Intelligence',
  },
  project: {
    title: 'Automated ML Pipeline for Satellite Imagery Analysis',
    subtitle: 'Satellite-Based Deforestation Detection Using Sentinel-2 and U-Net',
    studyArea: 'Joda, Odisha, India',
    coordinates: '22°01′00″ N, 85°26′00″ E',
    regionName: 'Keonjhar District, Eastern Ghats Fringe',
    heroEyebrow: 'REMOTE SENSING / ENVIRONMENTAL INTELLIGENCE',
    heroHeadlinePart1: 'Understanding',
    heroHeadlineItalic: 'Forest',
    heroHeadlinePart2: 'Change from Space.',
    heroDescription:
      'Exploring how satellite observations and deep learning can support the identification and mapping of forest-cover changes in Joda, Odisha, India.',
    infoStrip: [
      { label: 'STUDY AREA', value: 'Joda, Odisha' },
      { label: 'DATA SOURCE', value: 'Sentinel-2' },
      { label: 'APPROACH', value: 'U-Net Segmentation' },
    ],
  },
  about: {
    eyebrow: '01 / INTRODUCTION',
    heading: 'Observing Earth. Understanding Change.',
    description:
      'Satellite imagery provides a valuable perspective on changing landscapes. This project explores an automated machine-learning workflow using Sentinel-2 imagery and U-Net-based semantic segmentation to investigate forest-cover patterns and support deforestation analysis in the Joda study area.',
    extendedDescription:
      'By synthesizing multi-spectral orbital data across temporal checkpoints, the research investigates scalable methodologies for tracking canopy dynamics. The approach prioritizes repeatable processing pipelines over manual photo-interpretation.',
    focusAreas: [
      { title: 'Earth Observation', detail: '10m spatial resolution multispectral radiometric imagery' },
      { title: 'Semantic Segmentation', detail: 'Encoder-decoder deep neural network architectures' },
      { title: 'Environmental Monitoring', detail: 'Systematic temporal tracking of regional canopy coverage' },
    ],
  },
  objectives: [
    {
      id: 'obj-1',
      number: '01',
      title: 'Satellite Data Acquisition',
      description: 'Explore the acquisition of relevant Sentinel-2 imagery for the selected study area.',
      focusArea: 'Copernicus Open Access Hub & Google Earth Engine temporal catalogs',
    },
    {
      id: 'obj-2',
      number: '02',
      title: 'Image Preprocessing',
      description: 'Prepare satellite imagery through suitable processing, filtering, and normalization approaches.',
      focusArea: 'Atmospheric correction, cloud masking, and radiometric calibration',
    },
    {
      id: 'obj-3',
      number: '03',
      title: 'Forest Segmentation',
      description: 'Develop and assess U-Net-based image segmentation for identifying relevant land-cover patterns.',
      focusArea: 'Feature representation and spatial boundary delineation across canopy types',
    },
    {
      id: 'obj-4',
      number: '04',
      title: 'Change Analysis',
      description: 'Investigate how processed and segmented satellite observations can support forest-cover change mapping.',
      focusArea: 'Bi-temporal comparative analysis of land-cover transition vectors',
    },
  ] as Objective[],
  workflow: [
    {
      step: '01',
      title: 'Sentinel-2 Satellite Imagery',
      description: 'Identify and acquire suitable satellite observations.',
      technicalDetails: [
        'Multispectral Instrument (MSI) acquisitions',
        'Bands: B2 (Blue), B3 (Green), B4 (Red), B8 (NIR)',
        '10m spatial resolution surface reflectance data',
      ],
      satelliteBand: 'B2 / B3 / B4 / B8',
    },
    {
      step: '02',
      title: 'Preprocessing',
      description: 'Prepare imagery for consistent machine-learning analysis.',
      technicalDetails: [
        'Cloud and shadow masking algorithms',
        'Top-of-Atmosphere (TOA) to Surface Reflectance (BOA)',
        'Tiling into normalized 256×256 analysis patches',
      ],
      satelliteBand: 'L2A Processing',
    },
    {
      step: '03',
      title: 'U-Net Segmentation',
      description: 'Develop a semantic segmentation approach for relevant land-cover classes.',
      technicalDetails: [
        'Contracting path capturing contextual features',
        'Symmetric expanding path enabling precise spatial localization',
        'Skip connections preserving fine edge delineations',
      ],
      satelliteBand: 'Neural Topology',
    },
    {
      step: '04',
      title: 'Evaluation',
      description: 'Assess model performance using suitable evaluation methods.',
      technicalDetails: [
        'Cross-validation on stratified test patches',
        'Loss functions combining Cross-Entropy and Soft Dice',
        'Systematic hyperparameter validation procedures',
      ],
      satelliteBand: 'Validation Protocol',
    },
    {
      step: '05',
      title: 'Deforestation Mapping',
      description: 'Explore methods to visualize forest-cover changes based on analyzed imagery.',
      technicalDetails: [
        'Temporal differential matrix computation',
        'Post-classification spatial filtering for noise reduction',
        'Cartographic export of canopy persistence layers',
      ],
      satelliteBand: 'Change Vectors',
    },
  ] as WorkflowStage[],
  studyArea: {
    eyebrow: '04 / STUDY LOCATION',
    heading: 'A Closer Look at Joda, Odisha.',
    locationLabel: 'JODA / ODISHA / INDIA',
    coordinates: '22°01′ N, 85°26′ E',
    elevation: '450m – 800m above sea level',
    overview:
      'The project focuses on Joda, located in Odisha, India. This study area provides the geographic context for investigating satellite-based forest-cover analysis and potential change-detection approaches.',
    rationale:
      'Nestled within the mineral-rich Keonjhar district, the Joda region features dense dry-deciduous sal forest tracts situated alongside active industrial extraction zones. This juxtaposition makes it a significant proving ground for testing remote sensing segmentation resilience against complex edge environments.',
    metrics: [
      { label: 'Geographic Focus', val: 'Joda Municipality & Surroundings' },
      { label: 'State / Country', val: 'Odisha, India' },
      { label: 'Forest Typology', val: 'Dry Deciduous & Mixed Sal Forest' },
      { label: 'Key Challenge', val: 'Distinguishing canopy loss from seasonal shedding' },
    ],
  },
  technologies: [
    {
      name: 'Google Earth Engine',
      category: 'Geospatial Cloud Platform',
      description: 'Satellite imagery discovery and planetary-scale geospatial processing.',
      roleInProject: 'Catalog query, cloud-masked image compositing, and patch extraction.',
    },
    {
      name: 'Sentinel-2',
      category: 'Earth Observation Constellation',
      description: 'Multispectral Earth observation imagery with 5-day revisit frequency.',
      roleInProject: 'Multi-band radiometric inputs at 10m spatial resolution.',
    },
    {
      name: 'Python',
      category: 'Core Programming & Data Science',
      description: 'Data processing, tensor computation, and pipeline orchestration.',
      roleInProject: 'NumPy, Rasterio, and PyTorch ecosystem integration.',
    },
    {
      name: 'U-Net',
      category: 'Deep Learning Architecture',
      description: 'Convolutional architecture engineered specifically for semantic segmentation.',
      roleInProject: 'Pixel-level land-cover classification and edge delineation.',
    },
    {
      name: 'Geospatial Analysis',
      category: 'Remote Sensing Methodologies',
      description: 'Spatial interpretation, coordinate projection, and GIS mapping workflows.',
      roleInProject: 'Validation against reference ground truth and cartographic export.',
    },
  ] as Technology[],
  status: {
    eyebrow: '06 / PROJECT STATUS',
    heading: 'Pipeline & Platform Complete.',
    statement:
      'All core phases—U-Net model training, geospatial evaluation, FastAPI backend integration, and the interactive React analysis platform—are complete and verified.',
    items: [
      {
        phase: 'Phase 01',
        title: 'ML Model Development',
        status: 'Done',
        note: 'Custom bi-temporal U-Net backbone trained and exported (best_unet_joda.keras) on curated Sentinel-2 patch datasets.',
      },
      {
        phase: 'Phase 02',
        title: 'Model Evaluation',
        status: 'Done',
        note: 'Evaluated across the Joda AOI (114.59 km²) against Hansen Global Forest Change ground truth with threshold sweeps and ROC/PR curves.',
      },
      {
        phase: 'Phase 03',
        title: 'Full-Stack Deployment',
        status: 'Done',
        note: 'FastAPI inference backend and interactive React dashboard integrated with CSV/PDF reporting and deployed to Vercel.',
      },
    ] as ProjectStatusItem[],
  },
  team: [
    {
      id: 'member-1',
      name: 'Kashish',
      role: 'Phase 1 — Data Collection',
      initials: 'KA',
      bio: 'Collected the Sentinel-2 BEFORE and AFTER satellite images and the Hansen reference mask for Joda, Odisha.',
    },
    {
      id: 'member-2',
      name: 'Arpita',
      role: 'Phase 2 — Preprocessing',
      initials: 'AR',
      bio: 'Inspected metadata, verified spatial alignment, handled invalid pixels, prepared aligned TIFFs, and documented processing decisions.',
    },
    {
      id: 'member-3',
      name: 'Anuradha',
      role: 'Phase 3 — Patch Creation & Splitting',
      initials: 'AN',
      bio: 'Converted aligned satellite images into 256×256 pixel patches and created training, validation, and testing splits.',
    },
    {
      id: 'member-4',
      name: 'Vaishnavi',
      role: 'Phase 4 — U-Net Model',
      initials: 'VA',
      bio: 'Implemented and trained the U-Net semantic segmentation model to identify forest-loss regions.',
    },
    {
      id: 'member-5',
      name: 'Shrushti',
      role: 'Phase 5 — Evaluation & Geospatial Prediction',
      initials: 'SH',
      bio: 'Evaluated the model, mapped predicted forest-loss regions geographically, and prepared results for the dashboard.',
    },
  ] as TeamMember[],
  cta: {
    headline: 'Protecting Forests Begins with Understanding Them.',
    subtitle: 'Exploring how Earth observation and machine learning can contribute to environmental monitoring.',
    buttonText: 'Back to Top ↑',
  },
};
