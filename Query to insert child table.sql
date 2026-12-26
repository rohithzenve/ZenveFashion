USE zenve_fashion_db;

START TRANSACTION;

-- =====================================================
-- STEP 1: INSERT PRODUCT COLORS
-- =====================================================

INSERT INTO product_colors (
    product_id,
    color_name,
    color_hex
)
SELECT
    p.product_id,
    c.color_name,
    c.color_hex
FROM products p
JOIN JSON_TABLE(
    p.colors,
    '$[*]' COLUMNS (
        color_name VARCHAR(40) PATH '$.name',
        color_hex VARCHAR(7) PATH '$.hex'
    )
) AS c
WHERE NOT EXISTS (
    SELECT 1
    FROM product_colors pc
    WHERE pc.product_id = p.product_id
      AND pc.color_name = c.color_name
);


-- =====================================================
-- STEP 2: INSERT PRODUCT VARIANTS
-- =====================================================

SELECT COALESCE(MAX(variant_id), 0)
INTO @base_variant_id
FROM product_variants;

INSERT INTO product_variants (
    variant_id,
    product_id,
    color_id,
    size,
    sku,
    active
)
SELECT
    @base_variant_id + ROW_NUMBER() OVER (
        ORDER BY x.product_id, x.color_id, x.size
    ),
    x.product_id,
    x.color_id,
    x.size,
    x.sku,
    1
FROM (
    SELECT
        p.product_id,
        pc.color_id,
        s.size,
        s.sku
    FROM products p

    JOIN JSON_TABLE(
        p.sizes,
        '$[*]' COLUMNS (
            size VARCHAR(100) PATH '$.size',
            sku VARCHAR(100) PATH '$.sku'
        )
    ) AS s

    JOIN product_colors pc
        ON pc.product_id = p.product_id

    WHERE NOT EXISTS (
        SELECT 1
        FROM product_variants pv
        WHERE pv.product_id = p.product_id
          AND pv.color_id = pc.color_id
          AND pv.size = s.size
    )
) AS x;


-- =====================================================
-- STEP 3: INSERT INVENTORY
-- =====================================================

INSERT INTO inventory (
    product_id,
    size,
    color,
    sku,
    available_quantity,
    reserved_quantity,
    updated_at,
    reorder_level,
    variant_id
)
SELECT
    p.product_id,
    s.size,
    pc.color_name,
    s.sku,
    s.stock,
    0,
    NOW(),
    5,
    pv.variant_id
FROM products p

JOIN JSON_TABLE(
    p.sizes,
    '$[*]' COLUMNS (
        size VARCHAR(100) PATH '$.size',
        stock INT PATH '$.stock',
        sku VARCHAR(100) PATH '$.sku'
    )
) AS s

JOIN product_colors pc
    ON pc.product_id = p.product_id

JOIN product_variants pv
    ON pv.product_id = p.product_id
   AND pv.color_id = pc.color_id
   AND pv.size = s.size

WHERE NOT EXISTS (
    SELECT 1
    FROM inventory i
    WHERE i.product_id = p.product_id
      AND i.size = s.size
      AND i.color = pc.color_name
);

COMMIT;