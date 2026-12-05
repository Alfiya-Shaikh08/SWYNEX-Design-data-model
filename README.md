<<<<<<< HEAD
SWYNEX Task 01 - Design Data Model

1. About the Project

In this task, I am working on a sample service marketplace dataset. The main purpose is to design a data model for storing listing details and applying validation rules to the data.

The dataset contains 24 sample listings from different providers.

2. Collection

I have used a collection named "listings" to store the marketplace listing details.
Each listing contains information such as its ID, provider, category, price and current status.

3. Fields Used

Field Name| Data Type| Description
listing_id| String| Unique ID of each listing
provider| String| Name of the provider
category| String| Category of the listing
price| Number| Price of the listing
status| String| Current status of the listing

4. Validation Rules

I have defined the following rules for the listing data:

1. All five fields are mandatory.
2. Listing ID must be stored as a string.
3. Provider and category must contain string values.
4. Price must be a number and should not be negative.
5. Status can only be "open", "pending" or "closed".

5. Assumptions

- The provided dataset contains fictional practice records.
- Listing IDs are treated as text.
- Price cannot be less than zero.
- Only the three given status values are accepted.

6. Folder Structure

- "input" - Contains the original files provided for the task.
- "output" - Used to save the working and final output files.
- "schema" - Contains the listing validation schema.
- "evidence" - Used to store screenshots and validation results.

7. Limitations

This work is based only on the supplied practice dataset. The data is used for learning and testing purposes, not for any real business or production system.

8. MongoDB Implementation

- Created a MongoDB Atlas cluster.
- Created a database named `swynex`.
- Created a collection named `listings`.
- Successfully connected MongoDB using Node.js.
- Inserted 24 listing records into the collection.
- Applied JSON Schema validation rules.

9. Validation Testing

I tested the following cases:

| Test Case | Expected Result | Actual Result |
| Valid listing | Accepted | Accepted |
| Missing listing_id | Rejected | Rejected |
| Negative price | Rejected | Rejected |
| Invalid status | Rejected | Rejected |

All validation tests passed.

10. Evidence

Screenshots of MongoDB connection, inserted records and validation testing are saved in the `evidence` folder.
=======
# SWYNEX-Design-data-model
>>>>>>> adb0034d38a72426d7d14334c3001b862a1b6674
