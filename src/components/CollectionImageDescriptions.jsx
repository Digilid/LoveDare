import React from 'react';

const DEFAULT_COLLECTION_ROWS = [
  {
    id: 'productRowHappyPeriod',
    heading: 'Happy Period Box',
    img: 'assets/images/box-period.jpg',
    alt: 'Happy Period Box curated gift essentials',
    reverse: false,
    shortDesc:
      'Turns period care into thoughtful gifting—science-backed heat therapy, teas, and treats to ease PMS and cramps with well-deserved pampering.'
  },
  {
    id: 'productRowGiftIron',
    heading: 'Gift Iron – Not Gold',
    img: 'assets/images/box-iron.jpg',
    alt: 'Gift Iron Not Gold awareness and nutrition box',
    reverse: true,
    shortDesc:
      'Pairs iron-rich snacks, cookies, and an awareness booklet to combat anaemia and help women prioritize their everyday energy and vitality.'
  },
  {
    id: 'productRowPostpartum',
    heading: 'Post-Pregnancy Care Box',
    img: 'assets/images/box-postpartum.jpg',
    alt: 'Post Pregnancy Care Box for new mothers',
    reverse: false,
    shortDesc:
      'Crafted for the 4th trimester with soothing self-care essentials to comfort, nourish, and pamper new mothers during recovery.'
  },
  {
    id: 'productRowMenopause',
    heading: 'Pre & Post-Menopausal Gift Box',
    img: 'assets/images/box-menopause.jpg',
    alt: 'Pre and Post Menopausal wellness and comfort box',
    reverse: true,
    shortDesc:
      'A guided gift box breaking the silence around menopause—supporting women through hormonal changes so they feel seen, loved, and cared for.'
  }
];

export default function CollectionImageDescriptions({ rows = DEFAULT_COLLECTION_ROWS, sectionId = 'collectionExpandedSection' }) {
  return (
    <div id={sectionId}>
      <div className="space-y-4 sm:space-y-8 md:space-y-10" id="expandedRowsWrapper">
        {rows.map((row) => (
          <div
            key={row.id}
            id={row.id}
            className="bg-[#E6DCC6]/45 rounded-2xl p-3.5 sm:p-7 border border-[#B89F8A]/35 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex flex-row items-center gap-3.5 sm:gap-8">
              {/* Circular Product Image Badge */}
              <div className={`shrink-0 ${row.reverse ? 'order-2' : 'order-1'}`}>
                <div className="w-20 h-20 sm:w-36 sm:h-36 rounded-full overflow-hidden border-2 sm:border-4 border-[#F7F4EF] shadow-md bg-white">
                  <img
                    src={row.img}
                    alt={row.alt}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Collection Title & Short 2-Line Description */}
              <div
                className={`flex-1 min-w-0 text-left ${
                  row.reverse ? 'order-1' : 'order-2'
                }`}
              >
                <h3 className="font-serif text-sm sm:text-2xl font-semibold text-[#4B362A] mb-1 sm:mb-2 leading-snug">
                  {row.heading}
                </h3>
                <p className="text-[11px] sm:text-sm text-[#57524E] leading-snug sm:leading-relaxed mb-0 line-clamp-2">
                  {row.shortDesc}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

