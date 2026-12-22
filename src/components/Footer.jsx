
import { useState } from "react";

function Footer() {
  const [openSections, setOpenSections] = useState({});

  function toggleSection(title) {
    setOpenSections((previous) => ({
      ...previous,
      [title]: !previous[title],
    }));
  }

  const columns = [
    [
      {
        title: "Shop and Learn",
        items: [
          "Mac", "iPad", "iPhone", "Watch", "TV", "Music",
          "AirPods", "HomePod", "iPod touch", "Accessories", "Gift Cards"
        ],
      },
    ],
    [
      {
        title: "Services",
        items: [
          "Apple Music", "Apple TV+", "Apple Arcade", "iCloud",
          "Apple Pay", "Apple Books", "App Store"
        ],
      },
      {
        title: "Account",
        items: [
          "Manage Your Apple ID", "Apple Store Account", "iCloud.com"
        ],
      },
    ],
    [
      {
        title: "Apple Store",
        items: [
          "Find a Store", "Genius Bar", "Today at Apple", "Apple Camp",
          "Apple Store App", "Refurbished", "Financing",
          "Order Status", "Shopping Help"
        ],
      },
    ],
    [
      {
        title: "For Business",
        items: ["Apple and Business", "Shop for Business"],
      },
      {
        title: "For Education",
        items: [
          "Apple and Education", "Shop for Education", "Shop for College"
        ],
      },
      {
        title: "For Healthcare",
        items: ["Apple in Healthcare"],
      },
    ],
    [
      {
        title: "Apple Values",
        items: [
          "Accessibility", "Education", "Environment",
          "Privacy", "Supplier Responsibility"
        ],
      },
      {
        title: "About Apple",
        items: [
          "Newsroom", "Apple Leadership", "Career Opportunities",
          "Investors", "Contact Apple"
        ],
      },
    ],
  ];

  return (
    <footer className="footer-wrapper">
      <div className="container">

        <div className="upper-text-container">
          <p>
            1. Trade-in values vary. Additional terms from Apple or
            its trade-in partners may apply.
          </p>
          <p>
            Apple TV+ requires a subscription. Availability and
            features may vary by region.
          </p>
        </div>

        <div className="row footer-links-wrapper">
          {columns.map((column, index) => (
            <div className="col-12 col-md footer-column" key={index}>
              {column.map((group) => (
                <div className="footer-section" key={group.title}>

                  <button
                    className="footer-section-toggle"
                    type="button"
                    onClick={() => toggleSection(group.title)}
                    aria-expanded={!!openSections[group.title]}
                  >
                    <span>{group.title}</span>
                    <span className="footer-plus">
                      {openSections[group.title] ? "−" : "+"}
                    </span>
                  </button>

                  <ul
                    className={`footer-section-links ${
                      openSections[group.title] ? "footer-section-open" : ""
                    }`}
                  >
                    {group.items.map((item) => (
                      <li key={item}>
                        <a href="#">{item}</a>
                      </li>
                    ))}
                  </ul>

                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="my-apple-wrapper">
          More ways to shop: Find an Apple Store or other retailer near you.
        </div>

        <div className="footer-bottom">
          <div className="copyright">
            Copyright © 2020 Apple Inc. All rights reserved.
          </div>

          <div className="footer-links-terms">
            <ul>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Use</a></li>
              <li><a href="#sales">Sales and Refunds</a></li>
              <li><a href="#legal">Legal</a></li>
              <li><a href="#sitemap">Site Map</a></li>
            </ul>
          </div>

          <div className="footer-country">
            <span className="footer-country-name">
              United States
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
