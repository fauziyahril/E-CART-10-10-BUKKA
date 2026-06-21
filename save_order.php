<!-- save_order.php -->
<?php
// Save order to a JSON file (acts as simple database for Level 1 project)
header('Content-Type: application/json');

// Orders file path
$ordersFile = 'orders.json';

// Get the posted data
$orderData = json_decode(file_get_contents('php://input'), true);

if (!$orderData) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid order data']);
    exit;
}

// Load existing orders or create new array
$orders = [];
if (file_exists($ordersFile)) {
    $content = file_get_contents($ordersFile);
    if (!empty($content)) {
        $orders = json_decode($content, true);
        if (!is_array($orders)) $orders = [];
    }
}

// Add new order with timestamp
$orderData['savedAt'] = date('Y-m-d H:i:s');
$orders[] = $orderData;

// Save back to file
file_put_contents($ordersFile, json_encode($orders, JSON_PRETTY_PRINT));

// Return success response
echo json_encode(['success' => true, 'message' => 'Order saved successfully']);
?>