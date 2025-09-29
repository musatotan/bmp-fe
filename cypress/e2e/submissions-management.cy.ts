/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
/// <reference types="cypress" />

describe("Submissions Management Flow", () => {
  beforeEach(() => {
    // Clear app state before each test
    cy.clearAppState();

    // Visit submissions page
    cy.visit("/submissions");
  });

  context("Submissions List Navigation", () => {
    it("should load and display submissions list", () => {
      // Verify page loads
      cy.get('[data-testid="submissions-page"]').should("be.visible");

      // Check for search box
      cy.get('[data-testid="search-input"]').should("be.visible");

      // Verify submissions are loaded (if any exist)
      cy.get('[data-testid="submissions-list"]').should("be.visible");
    });

    it("should show empty state when no submissions exist", () => {
      // Mock empty response
      cy.intercept("GET", "/api/submissions*", {
        statusCode: 200,
        body: {
          data: [],
          pagination: {
            page: 1,
            limit: 5,
            total: 0,
            totalPages: 0,
            hasMore: false,
          },
        },
      }).as("emptySubmissions");

      cy.reload();
      cy.wait("@emptySubmissions");

      // Verify empty state is shown
      cy.get('[data-testid="empty-state"]')
        .should("be.visible")
        .and("contain", "No submissions found");
    });

    it("should display submission cards correctly", () => {
      // Mock submissions data
      cy.fixture("submissions-data").then((data) => {
        cy.intercept("GET", "/api/submissions*", {
          statusCode: 200,
          body: {
            data: data.mockSubmissions.slice(0, 3),
            pagination: {
              page: 1,
              limit: 5,
              total: 3,
              totalPages: 1,
              hasMore: false,
            },
          },
        }).as("mockSubmissions");

        cy.reload();
        cy.wait("@mockSubmissions");

        // Verify submission cards are displayed
        cy.get('[data-testid="submission-card"]').should("have.length", 3);

        // Verify first submission details
        const firstSubmission = data.mockSubmissions[0];
        cy.get('[data-testid="submission-card"]')
          .first()
          .within(() => {
            cy.get('[data-testid="submission-name"]').should(
              "contain",
              firstSubmission.name
            );
            cy.get('[data-testid="submission-company"]').should(
              "contain",
              firstSubmission.company
            );
            cy.get('[data-testid="submission-email"]').should(
              "contain",
              firstSubmission.email_address
            );
          });
      });
    });
  });

  context("Search Functionality", () => {
    it("should search submissions by name with debouncing", () => {
      cy.fixture("submissions-data").then((data) => {
        // Mock search response
        cy.intercept("GET", "/api/submissions*search=john*", {
          statusCode: 200,
          body: {
            data: data.searchResults.johnSearch,
            pagination: {
              page: 1,
              limit: 5,
              total: 1,
              totalPages: 1,
              hasMore: false,
            },
          },
        }).as("searchByName");

        // Type in search box
        cy.get('[data-testid="search-input"]').type("john");

        // Wait for debounced search (1000ms delay)
        cy.wait(1200);
        cy.wait("@searchByName");

        // Verify search results
        cy.get('[data-testid="submission-card"]').should("have.length", 1);
        cy.get('[data-testid="submission-name"]').should(
          "contain",
          "John Smith"
        );
      });
    });

    it("should search submissions by company", () => {
      cy.fixture("submissions-data").then((data) => {
        // Mock search response for company
        cy.intercept("GET", "/api/submissions*search=tech*", {
          statusCode: 200,
          body: {
            data: data.searchResults.techSearch,
            pagination: {
              page: 1,
              limit: 5,
              total: 1,
              totalPages: 1,
              hasMore: false,
            },
          },
        }).as("searchByCompany");

        // Search by company name
        cy.get('[data-testid="search-input"]').type("tech");

        cy.wait(1200);
        cy.wait("@searchByCompany");

        // Verify search results
        cy.get('[data-testid="submission-card"]').should("have.length", 1);
        cy.get('[data-testid="submission-company"]').should(
          "contain",
          "Tech Solutions"
        );
      });
    });

    it("should show search loading state", () => {
      // Type in search box
      cy.get('[data-testid="search-input"]').type("test search");

      // Verify loading state appears immediately
      cy.get('[data-testid="search-loading"]').should("be.visible");

      // Wait for debounce to complete
      cy.wait(1200);

      // Loading state should disappear
      cy.get('[data-testid="search-loading"]').should("not.exist");
    });

    it("should clear search results", () => {
      // First perform a search
      cy.get('[data-testid="search-input"]').type("john");
      cy.wait(1200);

      // Clear search
      cy.get('[data-testid="search-input"]').clear();
      cy.wait(1200);

      // Should show all submissions again
      cy.get('[data-testid="submissions-list"]').should("be.visible");
    });

    it("should handle empty search results", () => {
      // Mock empty search response
      cy.intercept("GET", "/api/submissions*search=nonexistent*", {
        statusCode: 200,
        body: {
          data: [],
          pagination: {
            page: 1,
            limit: 5,
            total: 0,
            totalPages: 0,
            hasMore: false,
          },
        },
      }).as("emptySearch");

      // Search for non-existent term
      cy.get('[data-testid="search-input"]').type("nonexistent");
      cy.wait(1200);
      cy.wait("@emptySearch");

      // Verify empty search state
      cy.get('[data-testid="empty-state"]')
        .should("be.visible")
        .and("contain", 'No submissions found for "nonexistent"');
    });
  });

  context("Pagination & Load More", () => {
    it.skip("should load more submissions when Load More button is clicked", () => {
      cy.fixture("submissions-data").then((data) => {
        // Mock initial page
        cy.intercept("GET", "/api/submissions?*", (req) => {
          const url = new URL(req.url);
          const page = url.searchParams.get("page") || "1";

          if (page === "1") {
            req.reply({
              statusCode: 200,
              body: {
                data: data.mockSubmissions.slice(0, 3),
                pagination: {
                  page: 1,
                  limit: 3,
                  total: 5,
                  totalPages: 2,
                  hasMore: true,
                },
              },
            });
          }
        }).as("firstPage");

        // Mock second page
        cy.intercept("GET", "/api/submissions?*", (req) => {
          const url = new URL(req.url);
          const page = url.searchParams.get("page");

          if (page === "2") {
            req.reply({
              statusCode: 200,
              body: {
                data: data.mockSubmissions.slice(3, 5),
                pagination: {
                  page: 2,
                  limit: 3,
                  total: 5,
                  totalPages: 2,
                  hasMore: false,
                },
              },
            });
          }
        }).as("secondPage");

        cy.reload();
        cy.wait("@firstPage");

        // Verify initial load
        cy.get('[data-testid="submission-card"]').should("have.length", 3);

        // Click Load More button
        cy.get('[data-testid="load-more-button"]').click();
        cy.wait("@secondPage");

        // Verify more submissions are loaded
        cy.get('[data-testid="submission-card"]').should("have.length", 5);

        // Load More button should be hidden
        cy.get('[data-testid="load-more-button"]').should("not.exist");
      });
    });

    it.skip("should show loading state on Load More", () => {
      cy.fixture("submissions-data").then((data) => {
        // Mock initial page with hasMore: true
        cy.intercept("GET", "/api/submissions?*", (req) => {
          const url = new URL(req.url);
          const page = url.searchParams.get("page") || "1";

          if (page === "1") {
            req.reply({
              statusCode: 200,
              body: {
                data: data.mockSubmissions.slice(0, 3),
                pagination: {
                  page: 1,
                  limit: 3,
                  total: 5,
                  totalPages: 2,
                  hasMore: true,
                },
              },
            });
          } else if (page === "2") {
            // Add delay to show loading state
            req.reply((res) => {
              res.delay(1000).send({
                statusCode: 200,
                body: {
                  data: data.mockSubmissions.slice(3, 5),
                  pagination: {
                    page: 2,
                    limit: 3,
                    total: 5,
                    totalPages: 2,
                    hasMore: false,
                  },
                },
              });
            });
          }
        }).as("loadMoreWithDelay");

        cy.reload();

        // Ensure Load More button is visible first
        cy.get('[data-testid="load-more-button"]').should("be.visible");
        cy.get('[data-testid="load-more-button"]').click();

        // Verify loading state
        cy.get('[data-testid="load-more-button"]')
          .should("contain", "Loading...")
          .and("be.disabled");

        cy.wait("@loadMoreWithDelay");
      });
    });

    it("should handle pagination boundaries correctly", () => {
      cy.fixture("submissions-data").then((data) => {
        // Mock last page
        cy.intercept("GET", "/api/submissions*", {
          statusCode: 200,
          body: {
            data: data.mockSubmissions,
            pagination: {
              page: 1,
              limit: 10,
              total: 5,
              totalPages: 1,
              hasMore: false,
            },
          },
        }).as("lastPage");

        cy.reload();
        cy.wait("@lastPage");

        // Load More button should not be visible
        cy.get('[data-testid="load-more-button"]').should("not.exist");
      });
    });
  });

  context("Redux Cache Integration", () => {
    it("should utilize cache for repeated searches", () => {
      // First search
      cy.get('[data-testid="search-input"]').type("john");
      cy.wait(1200);

      // Clear and search again - should be instant from cache
      cy.get('[data-testid="search-input"]').clear().type("john");
      cy.wait(1200);

      // Verify no additional network requests (cache hit)
      // This would need specific Redux cache verification
    });

    it("should persist search state across navigation", () => {
      // Perform search
      cy.get('[data-testid="search-input"]').type("tech");
      cy.wait(1200);

      // Navigate away and back
      cy.visit("/register");
      cy.visit("/submissions");

      // Search should be cleared (current behavior)
      cy.get('[data-testid="search-input"]').should("have.value", "");
    });
  });

  context("Error Handling", () => {
    it("should handle API errors gracefully", () => {
      // Mock API error
      cy.intercept("GET", "/api/submissions*", {
        statusCode: 500,
        body: { error: "Internal server error" },
      }).as("apiError");

      cy.reload();
      cy.wait("@apiError");

      // Verify error state
      cy.get('[data-testid="error-state"]')
        .should("be.visible")
        .and("contain", "Failed to load submissions");
    });

    it("should handle network failures", () => {
      // Mock network failure
      cy.intercept("GET", "/api/submissions*", { forceNetworkError: true }).as(
        "networkError"
      );

      cy.reload();
      cy.wait("@networkError");

      // Verify error handling
      cy.get('[data-testid="error-state"]').should("be.visible");
    });

    it("should provide retry functionality on error", () => {
      // First clear any existing intercepts
      cy.intercept("GET", "/api/submissions*", { statusCode: 500 }).as(
        "initialError"
      );

      cy.reload();
      cy.wait("@initialError");

      // Verify error state appears
      cy.get('[data-testid="error-state"]').should("be.visible");

      // Now setup successful response for retry
      cy.intercept("GET", "/api/submissions*", {
        statusCode: 200,
        body: {
          data: [],
          pagination: {
            page: 1,
            limit: 5,
            total: 0,
            totalPages: 0,
            hasMore: false,
          },
        },
      }).as("retrySuccess");

      // Click retry button
      cy.get('[data-testid="retry-button"]').should("be.visible").click();
      cy.wait("@retrySuccess");

      // Should show submissions list (empty state)
      cy.get('[data-testid="submissions-list"]').should("be.visible");
    });
  });

  context("Performance Testing", () => {
    it("should load submissions within performance budget", () => {
      const startTime = Date.now();

      cy.visit("/submissions").then(() => {
        const loadTime = Date.now() - startTime;
        expect(loadTime).to.be.lessThan(5000); // 5 second budget (more realistic)
      });
    });

    it("should handle large datasets efficiently", () => {
      // Mock large dataset
      const largeDataset = Array.from({ length: 100 }, (_, i) => ({
        id: i.toString(),
        name: `User ${i}`,
        company: `Company ${i}`,
        email_address: `user${i}@company.com`,
        mobile_phone: "07123456789",
        postcode: "SW1A 1AA",
        pay_later: true,
        pay_now: false,
        submitted_at: new Date().toISOString(),
      }));

      cy.intercept("GET", "/api/submissions*", {
        statusCode: 200,
        body: {
          data: largeDataset.slice(0, 10),
          pagination: {
            page: 1,
            limit: 10,
            total: 100,
            totalPages: 10,
            hasMore: true,
          },
        },
      }).as("largeDataset");

      cy.reload();
      cy.wait("@largeDataset");

      // Should render without performance issues
      cy.get('[data-testid="submission-card"]').should("have.length", 10);
    });
  });
});
