# Assertion Patterns

Use these patterns to create high-signal eval assertions.

## Good Assertions

- Checks correctness, not just file existence
- Uses explicit expected fields or values
- Fails when output is superficially formatted but semantically wrong
- Is objectively verifiable from output artifacts

## Weak Assertions to Avoid

- "A file was generated"
- "Output looks good"
- "The response is detailed"

## Strong Templates

1. Field correctness
- "Output includes field X with value matching source input section Y"

2. Structural requirements
- "Output includes markdown table with columns A, B, C"

3. Constraint validation
- "All extracted currency values are normalized to ISO codes"

4. Completeness checks
- "All required sections (A, B, C) are present and non-empty"

5. Consistency checks
- "Date range in summary matches dates in source document"

## Fast Rubric

- Discriminating: Would bad output fail this?
- Observable: Can I verify this from artifacts?
- Specific: Is there one clear pass/fail interpretation?
- Relevant: Does this align with user value?
