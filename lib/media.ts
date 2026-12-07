// اسلات‌های عکس. هر اسلات یک کلید پایدار دارد؛ پنل ادمین (آینده) بر اساس همین کلید عکس را در کالکشن `media`
// ذخیره می‌کند (docs/DATABASE.md). تا آن زمان می‌توانید `src` را اینجا یا در `product.gallery` بدهید.
export type MediaSlot = { key: string; src?: string; alt: string; ratio: string };

const slot = (key: string, alt: string, ratio = "4/5"): MediaSlot => ({ key, alt, ratio });

export const media = {
  storyWorkshop: slot("home.story.workshop", "کارگاه AURUM", "16/10"),
  lookbook: Array.from({ length: 8 }, (_, i) => slot(`home.lookbook.${i + 1}`, `گالری ${i + 1}`)),
  productCard: (id: string, name = id): MediaSlot => slot(`product.${id}.card`, name),
  product: (id: string): MediaSlot[] =>
    Array.from({ length: 6 }, (_, i) => slot(`product.${id}.gallery.${i + 1}`, `${id} ${i + 1}`)),
};
