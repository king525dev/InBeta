import ReactMarkdown from 'react-markdown';
import ContentHeader from './ContentHeader';
import ContentFooter from './ContentFooter';
import type { Components } from 'react-markdown'

const renderHeader: Components = {
     h1: ({ node: _, ...props }) => (
          <>
               <h1 {...props} />
               <ContentHeader />
          </>
     ),
}

const Content = () => {


     const content = `
# The Future of Renewable Energy: Powering a Sustainable World\

---

## 🌍 Introduction

As the global population continues to grow and industrialization expands, the demand for energy is at an all-time high. However, the environmental impact of fossil fuels has pushed nations and innovators to seek **cleaner, more sustainable alternatives**. Renewable energy sources—such as solar, wind, and hydro—are no longer futuristic ideas but essential components of our energy infrastructure.

---

## ☀️ Solar Power: Harnessing the Sun’s Potential

Solar energy has seen **massive growth** in the past decade, thanks to falling costs of photovoltaic (PV) panels and improved efficiency rates.

- **Pros:** Abundant, scalable, and increasingly affordable.  
- **Cons:** Weather-dependent and requires significant land area for large-scale installations.

 “Every hour, the sun beams enough energy onto Earth to power the world for a year.”  
 — *International Energy Agency (IEA)*

---

## 🌬 Wind Energy: The Power of the Air

Wind power is another rapidly growing sector, with offshore wind farms emerging as a key innovation. Advances in turbine design are helping to maximize output while minimizing environmental impact.

| Region | Installed Capacity (GW) | Growth Rate |
|--------|--------------------------|-------------|
| Europe | 260                      | 10%         |
| Asia   | 310                      | 14%         |
| North America | 180               | 8%          |

---

## 💧 Hydropower: The Oldest Renewable Resource

Hydropower remains the **largest source** of renewable electricity. Though efficient, it raises concerns about ecosystem disruption and displacement of communities.

### Recent Innovations

- Small-scale “run-of-river” systems  
- Fish-friendly turbine technologies  
- Integration with smart grids  

---

## ⚡ The Road Ahead

To meet the **UN’s 2030 Sustainable Development Goals**, global collaboration is essential. Governments, corporations, and individuals must invest in clean technologies, enforce climate-friendly policies, and adopt energy-efficient habits.

---

## 📚 Conclusion

Renewable energy is not just an alternative—it’s the future. By accelerating the shift toward sustainable power, humanity can ensure a cleaner, more resilient planet for generations to come.

---

*Tags: #RenewableEnergy #Sustainability #GreenTech #FutureOfEnergy*
     
`


     return (
          <main className='content-container'>
               <ReactMarkdown components={renderHeader}>
                    {content}
               </ReactMarkdown>
               <ContentFooter />
          </main>
     )
}

export default Content
