import React from "react";

const Grid = () => {
  return (
    <section>
      <BentoGrid>
        {[{ title: "Title1", description: "Description1", index: "1" }].map(
          (item, index) => (
            <BentoGridItem
              key={index}
              title={item.title}
              description={item.description}
            />
          )
        )}
      </BentoGrid>
    </section>
  );
};

export default Grid;
