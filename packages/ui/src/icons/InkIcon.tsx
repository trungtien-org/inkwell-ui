import * as React from "react";
import { cn } from "../lib/cn";

export interface InkIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
  strokeWidth?: number;
  title?: string;
}

interface IconDef {
  paths: string[];
  category: "craft" | "nature" | "ui" | "media" | "editor";
}

/**
 * 65 hand-crafted organic hand-drawn SVG icons (24x24 viewBox, calligraphic round caps).
 * Zero pixel squares — every stroke uses slight natural human curves.
 */
const ICON_DEFS = {
  FountainPenIcon: {
    category: "craft",
    paths: [
      "M19.5 4.2c.8.8.7 2.1-.1 2.9l-4.2 4.3-2.6-2.6 4.2-4.4c.8-.8 2-.9 2.7-.2z",
      "M12.6 8.8l-5.9 2.6-2.4 8.3 8.2-2.4 2.7-5.9",
      "M4.3 19.7l4.6-4.6",
      "M10.1 13.9a1.2 1.2 0 1 0 0-.1z",
    ],
  },
  BrushIcon: {
    category: "craft",
    paths: [
      "M18.8 3.6c1 .9.9 2.4 0 3.4l-6.6 6.8-2.8-2.7 6.5-7c.9-.9 2-1.2 2.9-.5z",
      "M9.4 11.1c-2.2.3-3.6 1.7-3.9 3.7-.2 1.6-1.3 2.5-2.6 2.8 1.4 1.5 4.2 1.9 6.3.7 1.9-1.1 2.7-3 2.8-4.6",
    ],
  },
  SealStampIcon: {
    category: "craft",
    paths: [
      "M5.2 4.8c4.4-.5 9.2-.4 13.7.1.5 4.5.4 9.5-.1 14.1-4.6.5-9.2.4-13.6-.1-.5-4.6-.5-9.5 0-14.1z",
      "M8.6 8.4h6.8M12 8.4v7.4M8.8 12.1h6.3M8.5 15.8h7",
    ],
  },
  CompassIcon: {
    category: "craft",
    paths: [
      "M12 3.2c.9 0 1.6.7 1.6 1.6S12.9 6.5 12 6.5s-1.6-.7-1.6-1.7.7-1.6 1.6-1.6z",
      "M11.1 6.4L6.2 20.3M12.9 6.4l4.9 13.9",
      "M7.4 14.5c2.9 1 6.2 1 9.2 0",
    ],
  },
  SketchbookIcon: {
    category: "craft",
    paths: [
      "M6.5 3.6h11.6c1 0 1.7.8 1.7 1.8v13.2c0 1-.8 1.8-1.8 1.8H6.5c-.9 0-1.6-.7-1.6-1.6V5.3c0-1 .7-1.7 1.6-1.7z",
      "M4.1 7.2h2.2M4.1 11.8h2.2M4.1 16.4h2.2",
      "M9.4 8.6h6.4M9.4 12.2h5.2M9.4 15.7h3.8",
    ],
  },
  ScrollIcon: {
    category: "craft",
    paths: [
      "M7.2 4.5h11.2c1.2 0 2.1.9 2.1 2.1 0 1.2-.9 2.1-2.1 2.1H17v10.2c0 1.3-1 2.3-2.3 2.3H5.8c-1.3 0-2.3-1-2.3-2.3 0-1.2 1-2.2 2.2-2.2H7V6.6c0-1.2.9-2.1 2.1-2.1z",
      "M9.8 10.2h4.6M9.8 13.8h3.8",
    ],
  },
  PaletteIcon: {
    category: "craft",
    paths: [
      "M12.2 3.5c-5 .1-8.8 3.9-8.7 8.6.1 4.4 3.4 7.8 7.8 7.9 1.6 0 2.6-1.1 2.4-2.4-.2-1.1.4-2 1.6-2h1.6c2.2 0 3.7-1.6 3.7-3.7 0-4.7-3.6-8.5-8.4-8.4z",
      "M7.8 10.4a.8.8 0 1 0 0 .1zM10.4 7.4a.8.8 0 1 0 0 .1zM14.8 7.8a.8.8 0 1 0 0 .1zM16.5 11.3a.8.8 0 1 0 0 .1z",
    ],
  },
  RulerIcon: {
    category: "craft",
    paths: [
      "M4.2 15.6L15.6 4.2l4.2 4.2-11.4 11.4-4.2-4.2z",
      "M12.4 7.4l1.7 1.7M9.6 10.2l1.2 1.2M6.8 13l1.7 1.7",
    ],
  },
  BambooIcon: {
    category: "nature",
    paths: [
      "M12.2 3.2c-.3 5.8-.2 11.6.1 17.6",
      "M10.4 8.5h3.5M10.4 14.5h3.5",
      "M12.2 7.5c2.2-2 4.6-2.4 6.8-1.5-1.6 2.1-4 3-6.8 1.5z",
      "M12 13.2c-2.3-1.8-4.7-2-6.8-.9 1.7 1.9 4.1 2.6 6.8.9z",
    ],
  },
  LotusIcon: {
    category: "nature",
    paths: [
      "M12 4.5c2 2.9 2.7 6.1 0 10.4-2.7-4.3-2-7.5 0-10.4z",
      "M12 14.9c2.9-1.2 5.4-3.7 6.2-7.2-2.6.5-4.7 2.2-6.2 4.8",
      "M12 14.9c-2.9-1.2-5.4-3.7-6.2-7.2 2.6.5 4.7 2.2 6.2 4.8",
      "M4.6 16.5c2.4 2.2 5 3.1 7.4 3.1s5-.9 7.4-3.1c-2.4-.5-5-.7-7.4-.7s-5 .2-7.4.7z",
    ],
  },
  LeafIcon: {
    category: "nature",
    paths: [
      "M19.4 4.7c-6.8-.4-12.1 2.7-13.5 9.1-.4 1.9.1 3.7 1.2 4.8 6.4-.8 12.1-5.2 12.3-13.9z",
      "M5.2 19.6c2.7-3.4 6.4-6.9 10.6-10.2",
    ],
  },
  SunIcon: {
    category: "nature",
    paths: [
      "M12 7.8a4.2 4.2 0 1 0 0 8.4 4.2 4.2 0 0 0 0-8.4z",
      "M12 2.8v2.3M12 18.9v2.3M4.8 12H2.7M21.3 12h-2.1M6.7 6.7L5.1 5.1M18.9 18.9l-1.6-1.6M17.3 6.7l1.6-1.6M5.1 18.9l1.6-1.6",
    ],
  },
  MoonIcon: {
    category: "nature",
    paths: [
      "M19.2 14.4A7.6 7.6 0 0 1 9.6 4.8a7.8 7.8 0 1 0 9.6 9.6z",
    ],
  },
  RainDropIcon: {
    category: "nature",
    paths: [
      "M12 3.5c-2.8 4.1-6.2 7.6-6.2 11.1a6.2 6.2 0 1 0 12.4 0c0-3.5-3.4-7-6.2-11.1z",
      "M9.4 15.2c.2 1.3 1.1 2.2 2.4 2.4",
    ],
  },
  SparkleIcon: {
    category: "nature",
    paths: [
      "M12 3.2c.5 4.4 2.3 6.6 6.8 7.3-4.5.7-6.3 2.9-6.8 7.3-.5-4.4-2.3-6.6-6.8-7.3 4.5-.7 6.3-2.9 6.8-7.3z",
      "M18.5 16.5l.6 1.9 1.9.6-1.9.6-.6 1.9-.6-1.9-1.9-.6 1.9-.6.6-1.9z",
    ],
  },
  CheckIcon: {
    category: "ui",
    paths: ["M4.5 12.6c1.9 1.6 3.5 3.4 4.8 5.2 2.8-4.5 6.4-8.5 10.4-11.9"],
  },
  CloseIcon: {
    category: "ui",
    paths: ["M5.4 5.6c4.2 4.3 8.8 8.7 13.1 13", "M18.5 5.4c-4.3 4.3-8.7 8.7-13.1 13.2"],
  },
  ChevronDownIcon: {
    category: "ui",
    paths: ["M5.8 9.2c2.1 2.1 4.2 4.1 6.2 5.9 2.1-1.9 4.2-3.9 6.2-5.9"],
  },
  ChevronRightIcon: {
    category: "ui",
    paths: ["M9.2 5.8c2.1 2.1 4.1 4.2 5.9 6.2-1.9 2.1-3.9 4.2-5.9 6.2"],
  },
  ChevronLeftIcon: {
    category: "ui",
    paths: ["M14.8 5.8c-2.1 2.1-4.1 4.2-5.9 6.2 1.9 2.1 3.9 4.2 5.9 6.2"],
  },
  ArrowRightIcon: {
    category: "ui",
    paths: ["M4.3 12.1c5.1-.2 10.2-.1 15.2 0", "M13.6 6.4c2.1 1.9 4.1 3.8 6 5.7-1.9 1.9-3.9 3.8-6 5.6"],
  },
  PlusIcon: {
    category: "ui",
    paths: ["M12.1 4.6c-.1 5-.1 10 0 14.9", "M4.6 12.1c5-.1 10-.1 14.9 0"],
  },
  MinusIcon: {
    category: "ui",
    paths: ["M4.8 12.1c4.8-.2 9.7-.1 14.5 0"],
  },
  SearchIcon: {
    category: "ui",
    paths: [
      "M10.7 4.2a6.6 6.6 0 1 0 0 13.2 6.6 6.6 0 0 0 0-13.2z",
      "M15.6 15.6l4.6 4.5",
    ],
  },
  CopyIcon: {
    category: "ui",
    paths: [
      "M8.6 8.6h10.2c.8 0 1.4.6 1.4 1.4v9.4c0 .8-.6 1.4-1.4 1.4H8.6c-.8 0-1.4-.6-1.4-1.4V10c0-.8.6-1.4 1.4-1.4z",
      "M5.4 15.4H4.8c-.8 0-1.4-.6-1.4-1.4V4.8c0-.8.6-1.4 1.4-1.4h9.2c.8 0 1.4.6 1.4 1.4v.8",
    ],
  },
  DownloadIcon: {
    category: "ui",
    paths: [
      "M12 4.2v11.2M7.6 11.4l4.4 4.4 4.4-4.4",
      "M4.6 18.8c4.9.3 9.9.3 14.8 0",
    ],
  },
  UploadIcon: {
    category: "ui",
    paths: [
      "M12 15.6V4.4M7.6 8.6L12 4.2l4.4 4.4",
      "M4.6 19.2c4.9.3 9.9.3 14.8 0",
    ],
  },
  TrashIcon: {
    category: "ui",
    paths: [
      "M4.5 6.8c5-.3 10-.3 15 0",
      "M9.4 6.6V4.6c0-.5.4-.9.9-.9h3.4c.5 0 .9.4.9.9v2",
      "M6.5 6.9l1 12.3c.1.7.6 1.2 1.3 1.2h6.4c.7 0 1.2-.5 1.3-1.2l1-12.3",
      "M10.2 10.6v6.2M13.8 10.6v6.2",
    ],
  },
  EditIcon: {
    category: "editor",
    paths: [
      "M15.8 4.4l3.8 3.8L8.4 19.4l-4.5.8.8-4.5L15.8 4.4z",
      "M13.4 6.8l3.8 3.8",
    ],
  },
  EyeIcon: {
    category: "ui",
    paths: [
      "M2.6 12c2.5-4.4 5.9-6.5 9.4-6.5s6.9 2.1 9.4 6.5c-2.5 4.4-5.9 6.5-9.4 6.5S5.1 16.4 2.6 12z",
      "M12 9.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6z",
    ],
  },
  RefreshIcon: {
    category: "ui",
    paths: [
      "M19.6 12a7.6 7.6 0 1 1-2.2-5.4l2.2 2",
      "M19.8 4.4v4.3h-4.3",
    ],
  },
  ShareIcon: {
    category: "ui",
    paths: [
      "M17.6 5.8a2.2 2.2 0 1 0 0 .1zM6.4 12a2.2 2.2 0 1 0 0 .1zM17.6 18.2a2.2 2.2 0 1 0 0 .1z",
      "M8.4 10.9l7.1-4.1M8.4 13.1l7.1 4.1",
    ],
  },
  StarIcon: {
    category: "ui",
    paths: [
      "M12 3.5l2.6 5.4 5.9.9-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.2 5.9-.9L12 3.5z",
    ],
  },
  HeartIcon: {
    category: "ui",
    paths: [
      "M12 20.1c-4.7-3.3-8.4-6.6-8.4-10.4 0-2.8 2.1-4.8 4.6-4.8 1.6 0 3 .9 3.8 2.3.8-1.4 2.2-2.3 3.8-2.3 2.5 0 4.6 2 4.6 4.8 0 3.8-3.7 7.1-8.4 10.4z",
    ],
  },
  BookOpenIcon: {
    category: "editor",
    paths: [
      "M12 6.2c-2.2-1.5-5.1-1.9-8.2-1.3v13.2c3.1-.6 6-.2 8.2 1.3",
      "M12 6.2c2.2-1.5 5.1-1.9 8.2-1.3v13.2c-3.1-.6-6-.2-8.2 1.3V6.2z",
    ],
  },
  LayersIcon: {
    category: "editor",
    paths: [
      "M12 3.8L3.4 8.4 12 13l8.6-4.6L12 3.8z",
      "M3.6 12.6L12 17l8.4-4.4",
      "M3.6 16.4L12 20.6l8.4-4.2",
    ],
  },
  SlidersIcon: {
    category: "editor",
    paths: [
      "M4.2 7.2h15.6M4.2 12.2h15.6M4.2 17.2h15.6",
      "M8.4 5.4v3.6M15.4 10.4v3.6M10.4 15.4v3.6",
    ],
  },
  TerminalIcon: {
    category: "editor",
    paths: [
      "M4.2 5.4h15.6c.8 0 1.4.6 1.4 1.4v10.4c0 .8-.6 1.4-1.4 1.4H4.2c-.8 0-1.4-.6-1.4-1.4V6.8c0-.8.6-1.4 1.4-1.4z",
      "M7.4 10.1l2.8 2.1-2.8 2.2M12.4 14.6h4.2",
    ],
  },
  GlobeIcon: {
    category: "ui",
    paths: [
      "M12 3.4a8.6 8.6 0 1 0 0 17.2 8.6 8.6 0 0 0 0-17.2z",
      "M3.6 12h16.8",
      "M12 3.4c2.5 2.4 3.8 5.4 3.8 8.6s-1.3 6.2-3.8 8.6c-2.5-2.4-3.8-5.4-3.8-8.6S9.5 5.8 12 3.4z",
    ],
  },
  InfoIcon: {
    category: "ui",
    paths: [
      "M12 3.6a8.4 8.4 0 1 0 0 16.8 8.4 8.4 0 0 0 0-16.8z",
      "M12 11v5.2M12 7.8v.4",
    ],
  },
  WarningIcon: {
    category: "ui",
    paths: [
      "M12 3.6L2.9 19.4h18.2L12 3.6z",
      "M12 9.6v4.6M12 16.8v.4",
    ],
  },
  VolumeIcon: {
    category: "media",
    paths: [
      "M4.2 9.4h3.4l4.6-4v13.2l-4.6-4H4.2V9.4z",
      "M15.6 8.6c1.4 1.8 1.4 5 0 6.8",
      "M18.4 6.2c2.4 3.2 2.4 8.4 0 11.6",
    ],
  },
  SoundOffIcon: {
    category: "media",
    paths: [
      "M4.2 9.4h3.4l4.6-4v13.2l-4.6-4H4.2V9.4z",
      "M15.4 9.2l4.8 5.2M20.2 9.2l-4.8 5.2",
    ],
  },
  FolderIcon: {
    category: "ui",
    paths: [
      "M3.6 6.4c0-.9.7-1.6 1.6-1.6h4.6l2 2.2h7c.9 0 1.6.7 1.6 1.6v9.2c0 .9-.7 1.6-1.6 1.6H5.2c-.9 0-1.6-.7-1.6-1.6V6.4z",
    ],
  },
  MessageIcon: {
    category: "media",
    paths: [
      "M4.2 6.2c0-1 .8-1.8 1.8-1.8h12c1 0 1.8.8 1.8 1.8v8.4c0 1-.8 1.8-1.8 1.8H9.8l-4.4 3.4.6-3.4H6c-1 0-1.8-.8-1.8-1.8V6.2z",
      "M8.4 9.4h7.2M8.4 12.6h4.8",
    ],
  },
  CalendarIcon: {
    category: "ui",
    paths: [
      "M4.5 6.4h15c.9 0 1.6.7 1.6 1.6v10.6c0 .9-.7 1.6-1.6 1.6h-15c-.9 0-1.6-.7-1.6-1.6V8c0-.9.7-1.6 1.6-1.6z",
      "M8.2 3.8v3.6M15.8 3.8v3.6M3.4 10.6h17.2",
      "M8.4 14.4h.2M12 14.4h.2M15.6 14.4h.2M8.4 17.4h.2M12 17.4h.2",
    ],
  },
  ClockIcon: {
    category: "ui",
    paths: [
      "M12 3.4a8.6 8.6 0 1 0 0 17.2 8.6 8.6 0 0 0 0-17.2z",
      "M12 7.2v5l3.6 2.1",
    ],
  },
  BellIcon: {
    category: "ui",
    paths: [
      "M6.4 15.8c0-2.5.4-6.4 1.6-8.4 1-1.7 2.4-2.6 4-2.6s3 .9 4 2.6c1.2 2 1.6 5.9 1.6 8.4",
      "M4.2 16.2c5.2.3 10.4.3 15.6 0",
      "M9.8 18.8c.6 1.1 1.4 1.6 2.2 1.6s1.6-.5 2.2-1.6",
    ],
  },
  LockIcon: {
    category: "ui",
    paths: [
      "M5.4 10.6h13.2c.9 0 1.6.7 1.6 1.6v6.8c0 .9-.7 1.6-1.6 1.6H5.4c-.9 0-1.6-.7-1.6-1.6v-6.8c0-.9.7-1.6 1.6-1.6z",
      "M8.2 10.5V7.6a3.8 3.8 0 0 1 7.6 0v2.9",
      "M12 14.2v2.6",
    ],
  },
  EyeOffIcon: {
    category: "ui",
    paths: [
      "M3.6 3.6l16.8 16.8",
      "M9.8 5.8c.7-.2 1.4-.3 2.2-.3 3.5 0 6.9 2.1 9.4 6.5-.9 1.6-2 2.9-3.2 3.9",
      "M6.2 7.7C4.8 8.8 3.6 10.2 2.6 12c2.5 4.4 5.9 6.5 9.4 6.5 1.4 0 2.7-.3 4-.9",
    ],
  },
  PlayIcon: {
    category: "media",
    paths: [
      "M6.8 4.8l12.4 7.2-12.4 7.2V4.8z",
    ],
  },
  PauseIcon: {
    category: "media",
    paths: [
      "M7.4 5.2h3.1v13.6H7.4V5.2z",
      "M13.5 5.2h3.1v13.6h-3.1V5.2z",
    ],
  },
  SendIcon: {
    category: "media",
    paths: [
      "M20.2 3.8L10.6 13.4",
      "M20.2 3.8l-6.4 16.4-3.2-6.8-6.8-3.2 16.4-6.4z",
    ],
  },
  FilterIcon: {
    category: "ui",
    paths: [
      "M3.8 5.2h16.4l-6.4 7.4v5.6l-3.6 1.6v-7.2L3.8 5.2z",
    ],
  },
  SortIcon: {
    category: "ui",
    paths: [
      "M8.2 5.2v13.6M5.2 8.2l3-3 3 3",
      "M15.8 18.8V5.2M12.8 15.8l3 3 3-3",
    ],
  },
  GripIcon: {
    category: "ui",
    paths: [
      "M9 6.5a.9.9 0 1 0 0 .1zM15 6.5a.9.9 0 1 0 0 .1z",
      "M9 12a.9.9 0 1 0 0 .1zM15 12a.9.9 0 1 0 0 .1z",
      "M9 17.5a.9.9 0 1 0 0 .1zM15 17.5a.9.9 0 1 0 0 .1z",
    ],
  },
  CloudIcon: {
    category: "nature",
    paths: [
      "M6.6 18.2h11.2a3.8 3.8 0 0 0 .5-7.6 5.4 5.4 0 0 0-10.3-1.4A4.2 4.2 0 0 0 6.6 18.2z",
    ],
  },
  CloudRainIcon: {
    category: "nature",
    paths: [
      "M6.4 14.8h11.2a3.6 3.6 0 0 0 .4-7.2 5.1 5.1 0 0 0-9.8-1.3A3.9 3.9 0 0 0 6.4 14.8z",
      "M8.2 17.6l-1.2 2.8M12.4 17.6l-1.2 2.8M16.6 17.6l-1.2 2.8",
    ],
  },
  CloudMistIcon: {
    category: "nature",
    paths: [
      "M6.4 13.6h11.2a3.4 3.4 0 0 0 .4-6.8 4.8 4.8 0 0 0-9.4-1.2A3.7 3.7 0 0 0 6.4 13.6z",
      "M4.5 16.8c4.8-.4 9.8.4 14.8 0M6.2 19.8c3.8-.3 7.8.3 11.6 0",
    ],
  },
  TrophyIcon: {
    category: "craft",
    paths: [
      "M7.4 4.4h9.2v5.4c0 2.6-2 4.8-4.6 4.8s-4.6-2.2-4.6-4.8V4.4z",
      "M7.4 6.2H4.6c0 2.4 1 4 2.8 4.4M16.6 6.2h2.8c0 2.4-1 4-2.8 4.4",
      "M12 14.6v4.6M8.2 19.4h7.6",
    ],
  },
  PaperclipIcon: {
    category: "editor",
    paths: [
      "M16.8 7.8l-7.6 7.6a2.3 2.3 0 0 1-3.3-3.3l8.2-8.2a3.8 3.8 0 0 1 5.4 5.4l-8.4 8.4a5.2 5.2 0 0 1-7.4-7.4l7.2-7.2",
    ],
  },
  MaximizeIcon: {
    category: "ui",
    paths: [
      "M4.6 9.4V4.6h4.8M19.4 9.4V4.6h-4.8M4.6 14.6v4.8h4.8M19.4 14.6v4.8h-4.8",
    ],
  },
  MinimizeIcon: {
    category: "ui",
    paths: [
      "M9.4 4.6v4.8H4.6M14.6 4.6v4.8h4.8M9.4 19.4v-4.8H4.6M14.6 19.4v-4.8h4.8",
    ],
  },
  ChevronUpIcon: {
    category: "ui",
    paths: ["M5.8 14.8c2.1-2.1 4.2-4.1 6.2-5.9 2.1 1.9 4.2 3.9 6.2 5.9"],
  },
  PinIcon: {
    category: "craft",
    paths: [
      "M14.4 4.2l5.4 5.4-1.8 1.8-1.4-.4-3.6 3.6.6 2.8-1.4 1.4-3.2-3.2-4.6 4.6 4.6-4.6-3.2-3.2 1.4-1.4 2.8.6 3.6-3.6-.4-1.4 1.8-1.8z",
    ],
  },
} as const satisfies Record<string, IconDef>;

export type InkIconName = keyof typeof ICON_DEFS;

function createInkIcon(name: InkIconName) {
  const def = ICON_DEFS[name];
  const Comp = React.forwardRef<SVGSVGElement, InkIconProps>(
    ({ size = 20, strokeWidth = 1.85, className, title, ...props }, ref) => (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn("inline-block shrink-0 align-middle", className)}
        aria-hidden={title ? undefined : true}
        role={title ? "img" : undefined}
        {...props}
      >
        {title ? <title>{title}</title> : null}
        {def.paths.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </svg>
    ),
  );
  Comp.displayName = name;
  return Comp;
}

export const FountainPenIcon = createInkIcon("FountainPenIcon");
export const BrushIcon = createInkIcon("BrushIcon");
export const SealStampIcon = createInkIcon("SealStampIcon");
export const CompassIcon = createInkIcon("CompassIcon");
export const SketchbookIcon = createInkIcon("SketchbookIcon");
export const ScrollIcon = createInkIcon("ScrollIcon");
export const PaletteIcon = createInkIcon("PaletteIcon");
export const RulerIcon = createInkIcon("RulerIcon");
export const BambooIcon = createInkIcon("BambooIcon");
export const LotusIcon = createInkIcon("LotusIcon");
export const LeafIcon = createInkIcon("LeafIcon");
export const SunIcon = createInkIcon("SunIcon");
export const MoonIcon = createInkIcon("MoonIcon");
export const RainDropIcon = createInkIcon("RainDropIcon");
export const SparkleIcon = createInkIcon("SparkleIcon");
export const CheckIcon = createInkIcon("CheckIcon");
export const CloseIcon = createInkIcon("CloseIcon");
export const ChevronDownIcon = createInkIcon("ChevronDownIcon");
export const ChevronRightIcon = createInkIcon("ChevronRightIcon");
export const ChevronLeftIcon = createInkIcon("ChevronLeftIcon");
export const ArrowRightIcon = createInkIcon("ArrowRightIcon");
export const PlusIcon = createInkIcon("PlusIcon");
export const MinusIcon = createInkIcon("MinusIcon");
export const SearchIcon = createInkIcon("SearchIcon");
export const CopyIcon = createInkIcon("CopyIcon");
export const DownloadIcon = createInkIcon("DownloadIcon");
export const UploadIcon = createInkIcon("UploadIcon");
export const TrashIcon = createInkIcon("TrashIcon");
export const EditIcon = createInkIcon("EditIcon");
export const EyeIcon = createInkIcon("EyeIcon");
export const RefreshIcon = createInkIcon("RefreshIcon");
export const ShareIcon = createInkIcon("ShareIcon");
export const StarIcon = createInkIcon("StarIcon");
export const HeartIcon = createInkIcon("HeartIcon");
export const BookOpenIcon = createInkIcon("BookOpenIcon");
export const LayersIcon = createInkIcon("LayersIcon");
export const SlidersIcon = createInkIcon("SlidersIcon");
export const TerminalIcon = createInkIcon("TerminalIcon");
export const GlobeIcon = createInkIcon("GlobeIcon");
export const InfoIcon = createInkIcon("InfoIcon");
export const WarningIcon = createInkIcon("WarningIcon");
export const VolumeIcon = createInkIcon("VolumeIcon");
export const SoundOffIcon = createInkIcon("SoundOffIcon");
export const FolderIcon = createInkIcon("FolderIcon");
export const MessageIcon = createInkIcon("MessageIcon");
export const CalendarIcon = createInkIcon("CalendarIcon");
export const ClockIcon = createInkIcon("ClockIcon");
export const BellIcon = createInkIcon("BellIcon");
export const LockIcon = createInkIcon("LockIcon");
export const EyeOffIcon = createInkIcon("EyeOffIcon");
export const PlayIcon = createInkIcon("PlayIcon");
export const PauseIcon = createInkIcon("PauseIcon");
export const SendIcon = createInkIcon("SendIcon");
export const FilterIcon = createInkIcon("FilterIcon");
export const SortIcon = createInkIcon("SortIcon");
export const GripIcon = createInkIcon("GripIcon");
export const CloudIcon = createInkIcon("CloudIcon");
export const CloudRainIcon = createInkIcon("CloudRainIcon");
export const CloudMistIcon = createInkIcon("CloudMistIcon");
export const TrophyIcon = createInkIcon("TrophyIcon");
export const PaperclipIcon = createInkIcon("PaperclipIcon");
export const MaximizeIcon = createInkIcon("MaximizeIcon");
export const MinimizeIcon = createInkIcon("MinimizeIcon");
export const ChevronUpIcon = createInkIcon("ChevronUpIcon");
export const PinIcon = createInkIcon("PinIcon");

export const INK_ICONS = {
  FountainPenIcon,
  BrushIcon,
  SealStampIcon,
  CompassIcon,
  SketchbookIcon,
  ScrollIcon,
  PaletteIcon,
  RulerIcon,
  BambooIcon,
  LotusIcon,
  LeafIcon,
  SunIcon,
  MoonIcon,
  RainDropIcon,
  SparkleIcon,
  CheckIcon,
  CloseIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ChevronLeftIcon,
  ChevronUpIcon,
  ArrowRightIcon,
  PlusIcon,
  MinusIcon,
  SearchIcon,
  CopyIcon,
  DownloadIcon,
  UploadIcon,
  TrashIcon,
  EditIcon,
  EyeIcon,
  EyeOffIcon,
  RefreshIcon,
  ShareIcon,
  StarIcon,
  HeartIcon,
  BookOpenIcon,
  LayersIcon,
  SlidersIcon,
  TerminalIcon,
  GlobeIcon,
  InfoIcon,
  WarningIcon,
  VolumeIcon,
  SoundOffIcon,
  FolderIcon,
  MessageIcon,
  CalendarIcon,
  ClockIcon,
  BellIcon,
  LockIcon,
  PlayIcon,
  PauseIcon,
  SendIcon,
  FilterIcon,
  SortIcon,
  GripIcon,
  CloudIcon,
  CloudRainIcon,
  CloudMistIcon,
  TrophyIcon,
  PaperclipIcon,
  MaximizeIcon,
  MinimizeIcon,
  PinIcon,
} as const;

export const INK_ICON_NAMES = Object.keys(INK_ICONS) as InkIconName[];

export const INK_ICON_CATEGORIES: Record<InkIconName, IconDef["category"]> = Object.fromEntries(
  Object.entries(ICON_DEFS).map(([k, v]) => [k, v.category]),
) as Record<InkIconName, IconDef["category"]>;

export function InkIcon({
  name,
  ...props
}: InkIconProps & { name: InkIconName }): React.ReactElement {
  const IconComp = INK_ICONS[name];
  return <IconComp {...props} />;
}
