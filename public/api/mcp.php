<?php
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, Mcp-Session-Id');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    echo json_encode([
        'name' => 'perkins-publisher',
        'title' => 'Perkins Publisher MCP Server',
        'version' => '1.0.0',
        'protocolVersion' => '2025-03-26',
        'transport' => 'streamable-http',
        'serverCard' => 'https://www.perkinspublisher.com/.well-known/mcp/server-card.json',
        'documentation' => 'https://www.perkinspublisher.com/llms.txt'
    ]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['jsonrpc' => '2.0', 'error' => ['code' => -32601, 'message' => 'Method not allowed']]);
    exit;
}

$raw = file_get_contents('php://input');
$req = json_decode($raw, true);

if (!is_array($req) || empty($req['method'])) {
    http_response_code(400);
    echo json_encode(['jsonrpc' => '2.0', 'id' => $req['id'] ?? null, 'error' => ['code' => -32600, 'message' => 'Invalid JSON-RPC request']]);
    exit;
}

$id = $req['id'] ?? null;
$method = (string)$req['method'];
$params = is_array($req['params'] ?? null) ? $req['params'] : [];

$servicesCatalog = [
    ['id' => 'promo-publishing-499', 'name' => 'Complete Promotional Publishing Package', 'priceEur' => 499, 'includes' => ['Custom 3D Cover Design', 'Line Editing & Proofreading', 'eBook + Paperback + Hardcover Formatting', 'Official EU ISBN', '100+ Global Distribution Platforms', '100% Author Royalties']],
    ['id' => 'publishing', 'name' => 'Turnkey Book Publishing & Global Distribution', 'url' => 'https://www.perkinspublisher.com/services/publishing'],
    ['id' => 'ghostwriting', 'name' => 'Professional Book Ghostwriting', 'url' => 'https://www.perkinspublisher.com/services/ghostwriting'],
    ['id' => 'editing', 'name' => 'Developmental Editing & Proofreading', 'url' => 'https://www.perkinspublisher.com/services/editing'],
    ['id' => 'cover-design', 'name' => 'Custom Book Cover Design & Typesetting', 'url' => 'https://www.perkinspublisher.com/services/cover-design'],
    ['id' => 'distribution', 'name' => 'Global Wholesale Distribution', 'url' => 'https://www.perkinspublisher.com/services/distribution'],
    ['id' => 'kdp', 'name' => 'Amazon KDP Setup & Optimization', 'url' => 'https://www.perkinspublisher.com/services/kdp'],
    ['id' => 'audiobook', 'name' => 'Audiobook Production (Audible / ACX)', 'url' => 'https://www.perkinspublisher.com/services/audiobook'],
    ['id' => 'marketing', 'name' => 'Strategic Book Marketing', 'url' => 'https://www.perkinspublisher.com/services/marketing'],
];

if ($method === 'notifications/initialized') {
    http_response_code(202);
    exit;
}

if ($method === 'ping') {
    echo json_encode(['jsonrpc' => '2.0', 'id' => $id, 'result' => new stdClass()]);
    exit;
}

if ($method === 'initialize') {
    echo json_encode([
        'jsonrpc' => '2.0',
        'id' => $id,
        'result' => [
            'protocolVersion' => '2025-03-26',
            'capabilities' => [
                'tools' => ['listChanged' => false],
                'resources' => ['subscribe' => false, 'listChanged' => false],
                'prompts' => ['listChanged' => false],
            ],
            'serverInfo' => [
                'name' => 'perkins-publisher',
                'title' => 'Perkins Publisher MCP Server',
                'version' => '1.0.0',
            ],
        ],
    ]);
    exit;
}

if ($method === 'tools/list') {
    echo json_encode([
        'jsonrpc' => '2.0',
        'id' => $id,
        'result' => [
            'tools' => [
                [
                    'name' => 'list_publishing_services',
                    'description' => 'List Perkins Publisher book publishing, editing, ghostwriting, cover design, and distribution packages.',
                    'inputSchema' => ['type' => 'object', 'properties' => new stdClass()],
                ],
                [
                    'name' => 'estimate_publishing_quote',
                    'description' => 'Estimate flat-rate publishing investment in EUR based on selected services and manuscript word count.',
                    'inputSchema' => [
                        'type' => 'object',
                        'properties' => [
                            'wordCount' => ['type' => 'number', 'description' => 'Manuscript word count'],
                            'promoPackage' => ['type' => 'boolean', 'description' => 'Whether evaluating the €499 promotional publishing package'],
                        ],
                    ],
                ],
                [
                    'name' => 'get_contact_info',
                    'description' => 'Return Perkins Publisher Malta headquarters address, email, and telephone/WhatsApp contact details.',
                    'inputSchema' => ['type' => 'object', 'properties' => new stdClass()],
                ],
            ],
        ],
    ]);
    exit;
}

if ($method === 'tools/call') {
    $toolName = $params['name'] ?? '';
    $args = is_array($params['arguments'] ?? null) ? $params['arguments'] : [];

    if ($toolName === 'list_publishing_services') {
        echo json_encode([
            'jsonrpc' => '2.0',
            'id' => $id,
            'result' => [
                'content' => [
                    ['type' => 'text', 'text' => json_encode($servicesCatalog, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES)],
                ],
            ],
        ]);
        exit;
    }

    if ($toolName === 'estimate_publishing_quote') {
        $wordCount = isset($args['wordCount']) ? max(0, (int)$args['wordCount']) : 45000;
        $promo = array_key_exists('promoPackage', $args) ? (bool)$args['promoPackage'] : true;
        $quoteEur = $promo ? 499 : (1500 + ($wordCount > 60000 ? 900 : 0));
        echo json_encode([
            'jsonrpc' => '2.0',
            'id' => $id,
            'result' => [
                'content' => [
                    ['type' => 'text', 'text' => json_encode([
                        'estimatedPriceEur' => $quoteEur,
                        'wordCount' => $wordCount,
                        'royaltiesRetained' => '100%',
                        'inquiryUrl' => 'https://www.perkinspublisher.com/contact',
                    ], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES)],
                ],
            ],
        ]);
        exit;
    }

    if ($toolName === 'get_contact_info') {
        echo json_encode([
            'jsonrpc' => '2.0',
            'id' => $id,
            'result' => [
                'content' => [
                    ['type' => 'text', 'text' => json_encode([
                        'organization' => 'Perkins Publisher',
                        'headquarters' => 'Għajnsielem, Gozo, GSM 1010, Malta',
                        'email' => 'info@perkinspublisher.com',
                        'internationalPhone' => '+1 (803) 346-3495',
                        'maltaPhone' => '+356 9944 4044',
                        'website' => 'https://www.perkinspublisher.com/',
                        'contactPage' => 'https://www.perkinspublisher.com/contact',
                    ], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES)],
                ],
            ],
        ]);
        exit;
    }

    echo json_encode(['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => -32602, 'message' => "Unknown tool: $toolName"]]);
    exit;
}

if ($method === 'resources/list') {
    echo json_encode([
        'jsonrpc' => '2.0',
        'id' => $id,
        'result' => [
            'resources' => [
                [
                    'uri' => 'https://www.perkinspublisher.com/llms.txt',
                    'name' => 'Perkins Publisher LLMs.txt',
                    'mimeType' => 'text/plain',
                ],
            ],
        ],
    ]);
    exit;
}

if ($method === 'resources/read') {
    $llmsPath = dirname(__DIR__) . '/llms.txt';
    $text = is_file($llmsPath) ? file_get_contents($llmsPath) : '# Perkins Publisher';
    echo json_encode([
        'jsonrpc' => '2.0',
        'id' => $id,
        'result' => [
            'contents' => [
                [
                    'uri' => $params['uri'] ?? 'https://www.perkinspublisher.com/llms.txt',
                    'mimeType' => 'text/plain',
                    'text' => $text,
                ],
            ],
        ],
    ]);
    exit;
}

if ($method === 'prompts/list') {
    echo json_encode(['jsonrpc' => '2.0', 'id' => $id, 'result' => ['prompts' => []]]);
    exit;
}

echo json_encode(['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => -32601, 'message' => "Method not found: $method"]]);
