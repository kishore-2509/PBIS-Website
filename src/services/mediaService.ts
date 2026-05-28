import v1Src from "@/assets/14999564_1920_1080_25fps.mp4";
import v2Src from "@/assets/174086-850404739.mp4";
import v3Src from "@/assets/8348320-uhd_3840_2160_25fps.mp4";
import v4Src from "@/assets/data-entry-bg.mp4";
import v5Src from "@/assets/ar-management-bg.mp4";
import v6Src from "@/assets/process-automation-bg.mp4";
import healthcareBpoBg from "@/assets/healthcare_bpo_bg.png";

function getVideo(src: string): string {
  return src;
}

export const mediaService = {
  videos: {
    v1: getVideo(v1Src),
    v2: getVideo(v2Src),
    v3: getVideo(v3Src),
    v4: getVideo(v4Src),
    v5: getVideo(v5Src),
    v6: getVideo(v6Src),
  },
  images: {
    healthcareBpoBg,
  },
};
