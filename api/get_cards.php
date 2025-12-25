<?php
require_once 'config.php';

$conn = getDBConnection();

try {
    $sql = "SELECT id, name, image, description, upright, reversed FROM tarot_cards ORDER BY id ASC";
    $result = $conn->query($sql);
    
    $cards = array();
    
    if ($result->num_rows > 0) {
        while($row = $result->fetch_assoc()) {
            $cards[] = $row;
        }
    }
    
    echo json_encode($cards, JSON_UNESCAPED_UNICODE);
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(array(
        'error' => '获取卡片失败',
        'message' => $e->getMessage()
    ), JSON_UNESCAPED_UNICODE);
} finally {
    $conn->close();
}
?>

