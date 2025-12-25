<?php
require_once 'config.php';

$conn = getDBConnection();

try {
    // 获取 POST 数据
    $data = json_decode(file_get_contents('php://input'), true);
    
    if (!isset($data['card_id']) || !isset($data['timestamp'])) {
        http_response_code(400);
        echo json_encode(array('error' => '缺少必要参数'), JSON_UNESCAPED_UNICODE);
        exit;
    }
    
    $card_id = intval($data['card_id']);
    $timestamp = $data['timestamp'];
    $session_id = isset($data['session_id']) ? $data['session_id'] : session_id();
    
    // 插入选择记录
    $stmt = $conn->prepare("INSERT INTO card_selections (card_id, session_id, selected_at) VALUES (?, ?, ?)");
    $stmt->bind_param("iss", $card_id, $session_id, $timestamp);
    
    if ($stmt->execute()) {
        echo json_encode(array(
            'success' => true,
            'message' => '卡片选择已保存',
            'selection_id' => $conn->insert_id
        ), JSON_UNESCAPED_UNICODE);
    } else {
        throw new Exception($stmt->error);
    }
    
    $stmt->close();
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(array(
        'error' => '保存失败',
        'message' => $e->getMessage()
    ), JSON_UNESCAPED_UNICODE);
} finally {
    $conn->close();
}
?>

