export interface ImageDataType {
	id: number;
	image_id: string;
	data: {
		grain_prediction: {
			size_mm: number;
			distribution_mm: {
				D10: number;
				D16: number;
				D25: number;
				D50: number;
				D50mean: number;
				D65: number;
				D75: number;
				D84: number;
				D90: number;
			};
		};
		coin_prediction: {
			mm_per_pixel: number;
			coin_label: string;
			coin_center_x: number;
			coin_center_y: number;
			coin_radius_px: number;
		};
	} | null;
}

export interface MetaDataType {
  grain_prediction: {
    size_mm: number;
    distribution_mm: {
      D10: number;
      D16: number;
      D25: number;
      D50: number;
      D50mean: number;
      D65: number;
      D75: number;
      D84: number;
      D90: number;
    };
  };
  coin_prediction: {
    mm_per_pixel: number;
    coin_label: string;
    coin_center_x: number;
    coin_center_y: number;
    coin_radius_px: number;
  };
}
