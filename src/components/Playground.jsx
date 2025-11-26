import React, { useState, useCallback } from 'react';
import ReactFlow, {
    Background,
    Controls,
    MiniMap,
    addEdge,
    useNodesState,
    useEdgesState,
    Handle,
    Position,
} from 'reactflow';
import 'reactflow/dist/style.css';

// --- Puzzle Shapes (SVG Paths) ---

const TAB_SIZE = 15;
const CORNER_RADIUS = 8;

// Left side flat, Right side convex tab
const StartPieceShape = ({ width, height, color, icon, label }) => (
    <svg width={width + TAB_SIZE} height={height} style={{ overflow: 'visible' }}>
        <defs>
            <filter id={`shadow-${label}`} x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="2" dy="2" stdDeviation="3" floodColor="#00000033" />
            </filter>
        </defs>
        <path
            d={`
        M 0 ${CORNER_RADIUS}
        Q 0 0 ${CORNER_RADIUS} 0
        L ${width} 0
        L ${width} ${height / 2 - TAB_SIZE}
        Q ${width + TAB_SIZE} ${height / 2 - TAB_SIZE} ${width + TAB_SIZE} ${height / 2}
        Q ${width + TAB_SIZE} ${height / 2 + TAB_SIZE} ${width} ${height / 2 + TAB_SIZE}
        L ${width} ${height}
        L ${CORNER_RADIUS} ${height}
        Q 0 ${height} 0 ${height - CORNER_RADIUS}
        Z
      `}
            fill={color}
            stroke="white"
            strokeWidth="2"
            filter={`url(#shadow-${label})`}
        />
        <foreignObject x="0" y="0" width={width} height={height}>
            <div className="puzzle-content start-content">
                <span className="puzzle-icon">{icon}</span>
                <span className="puzzle-label">{label}</span>
            </div>
        </foreignObject>
    </svg>
);

// Left side concave slot, Right side 4 convex tabs (for 4 tools)
const CorePieceShape = ({ width, height, color }) => {
    // We need 4 tabs on the right side to connect to the 4 tools
    // The height will be large enough to accommodate them.
    // Let's assume the core piece is tall.
    const sectionHeight = height / 4;

    let path = `M ${TAB_SIZE} ${CORNER_RADIUS} Q ${TAB_SIZE} 0 ${TAB_SIZE + CORNER_RADIUS} 0 L ${width} 0`;

    // Right side tabs
    for (let i = 0; i < 4; i++) {
        const centerY = sectionHeight * i + sectionHeight / 2;
        path += ` L ${width} ${centerY - TAB_SIZE}`;
        path += ` Q ${width + TAB_SIZE} ${centerY - TAB_SIZE} ${width + TAB_SIZE} ${centerY}`;
        path += ` Q ${width + TAB_SIZE} ${centerY + TAB_SIZE} ${width} ${centerY + TAB_SIZE}`;
    }

    path += ` L ${width} ${height}`;
    path += ` L ${TAB_SIZE + CORNER_RADIUS} ${height}`;
    path += ` Q ${TAB_SIZE} ${height} ${TAB_SIZE} ${height - CORNER_RADIUS}`;

    // Left side slot (center)
    path += ` L ${TAB_SIZE} ${height / 2 + TAB_SIZE}`;
    path += ` Q 0 ${height / 2 + TAB_SIZE} 0 ${height / 2}`;
    path += ` Q 0 ${height / 2 - TAB_SIZE} ${TAB_SIZE} ${height / 2 - TAB_SIZE}`;
    path += ` Z`;

    return (
        <svg width={width + TAB_SIZE} height={height} style={{ overflow: 'visible' }}>
            <defs>
                <filter id="shadow-core" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="2" dy="2" stdDeviation="3" floodColor="#00000033" />
                </filter>
            </defs>
            <path d={path} fill={color} stroke="white" strokeWidth="2" filter="url(#shadow-core)" />
            <foreignObject x={TAB_SIZE} y="0" width={width - TAB_SIZE} height={height}>
                <div className="puzzle-content core-content">
                    <div className="core-logo-circle">S</div>
                    <div className="core-text">
                        <span className="core-title">Skyhook</span>
                        <span className="core-subtitle">Platform</span>
                    </div>
                </div>
            </foreignObject>
        </svg>
    );
};

// Left side concave slot, Right side flat
const EndPieceShape = ({ width, height, color, icon, label, category }) => (
    <svg width={width + TAB_SIZE} height={height} style={{ overflow: 'visible' }}>
        <defs>
            <filter id={`shadow-${label}`} x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="2" dy="2" stdDeviation="3" floodColor="#00000033" />
            </filter>
        </defs>
        <path
            d={`
        M ${TAB_SIZE} ${CORNER_RADIUS}
        Q ${TAB_SIZE} 0 ${TAB_SIZE + CORNER_RADIUS} 0
        L ${width + TAB_SIZE - CORNER_RADIUS} 0
        Q ${width + TAB_SIZE} 0 ${width + TAB_SIZE} ${CORNER_RADIUS}
        L ${width + TAB_SIZE} ${height - CORNER_RADIUS}
        Q ${width + TAB_SIZE} ${height} ${width + TAB_SIZE - CORNER_RADIUS} ${height}
        L ${TAB_SIZE + CORNER_RADIUS} ${height}
        Q ${TAB_SIZE} ${height} ${TAB_SIZE} ${height - CORNER_RADIUS}
        L ${TAB_SIZE} ${height / 2 + TAB_SIZE}
        Q 0 ${height / 2 + TAB_SIZE} 0 ${height / 2}
        Q 0 ${height / 2 - TAB_SIZE} ${TAB_SIZE} ${height / 2 - TAB_SIZE}
        Z
      `}
            fill={color}
            stroke="white"
            strokeWidth="2"
            filter={`url(#shadow-${label})`}
        />
        <foreignObject x={TAB_SIZE} y="0" width={width} height={height}>
            <div className="puzzle-content end-content">
                <span className="puzzle-icon">{icon}</span>
                <div className="puzzle-info">
                    <span className="puzzle-label">{label}</span>
                    <span className="puzzle-category">{category}</span>
                </div>
            </div>
        </foreignObject>
    </svg>
);

// --- Custom Node Components ---

const CloudPuzzleNode = ({ data }) => {
    return (
        <div className="puzzle-node-wrapper">
            <StartPieceShape width={160} height={100} color={data.color} icon={data.icon} label={data.label} />
            <Handle type="source" position={Position.Right} className="handle-hidden" />
        </div>
    );
};

const CorePuzzleNode = ({ data }) => {
    return (
        <div className="puzzle-node-wrapper">
            <Handle type="target" position={Position.Left} className="handle-hidden" style={{ top: '50%' }} />
            <CorePieceShape width={200} height={440} color="#4f46e5" />
            {/* Invisible handles for the 4 tools */}
            <Handle type="source" position={Position.Right} id="h1" className="handle-hidden" style={{ top: '12.5%' }} />
            <Handle type="source" position={Position.Right} id="h2" className="handle-hidden" style={{ top: '37.5%' }} />
            <Handle type="source" position={Position.Right} id="h3" className="handle-hidden" style={{ top: '62.5%' }} />
            <Handle type="source" position={Position.Right} id="h4" className="handle-hidden" style={{ top: '87.5%' }} />
        </div>
    );
};

const ToolPuzzleNode = ({ data }) => {
    return (
        <div className="puzzle-node-wrapper">
            <Handle type="target" position={Position.Left} className="handle-hidden" />
            <EndPieceShape
                width={180}
                height={90}
                color={data.color}
                icon={data.icon}
                label={data.label}
                category={data.category}
            />
        </div>
    );
};

const nodeTypes = {
    cloud: CloudPuzzleNode,
    core: CorePuzzleNode,
    tool: ToolPuzzleNode,
};

const toolOptions = {
    cloud: [
        { id: 'aws', label: 'AWS', icon: '☁️', color: '#FF9900' },
        { id: 'gcp', label: 'GCP', icon: '🌈', color: '#4285F4' },
        { id: 'azure', label: 'Azure', icon: '🔷', color: '#0078D4' }
    ],
    vcs: [
        { id: 'github', label: 'GitHub', icon: '🐙', color: '#24292e' },
        { id: 'gitlab', label: 'GitLab', icon: '🦊', color: '#FC6D26' }
    ],
    ci: [
        { id: 'github-actions', label: 'GitHub Actions', icon: '▶️', color: '#2088FF' },
        { id: 'argo', label: 'Argo CD', icon: '🐙', color: '#EF7B4D' },
        { id: 'circle', label: 'CircleCI', icon: '⭕', color: '#343434' }
    ],
    observability: [
        { id: 'prometheus', label: 'Prometheus', icon: '🔥', color: '#E6522C' },
        { id: 'datadog', label: 'Datadog', icon: '🐶', color: '#632CA6' }
    ],
    registry: [
        { id: 'dockerhub', label: 'Docker Hub', icon: '🐳', color: '#2496ED' },
        { id: 'ecr', label: 'ECR', icon: '📦', color: '#FF9900' }
    ]
};

const ArchitecturePlayground = () => {
    const [selectedCloud, setSelectedCloud] = useState('aws');
    const [selectedTools, setSelectedTools] = useState({
        vcs: 'github',
        ci: 'github-actions',
        observability: 'prometheus',
        registry: 'dockerhub'
    });

    const generateNodes = useCallback(() => {
        const cloudData = toolOptions.cloud.find(c => c.id === selectedCloud);
        const vcsData = toolOptions.vcs.find(t => t.id === selectedTools.vcs);
        const ciData = toolOptions.ci.find(t => t.id === selectedTools.ci);
        const obsData = toolOptions.observability.find(t => t.id === selectedTools.observability);
        const regData = toolOptions.registry.find(t => t.id === selectedTools.registry);

        const startX = 50;
        const coreX = startX + 160 - 2; // Overlap slightly to hide gap
        const toolsX = coreX + 200 - 2;

        const coreY = 50;
        const cloudY = coreY + (440 / 2) - 50; // Center vertically relative to core

        return [
            {
                id: 'cloud',
                type: 'cloud',
                position: { x: startX, y: cloudY },
                data: { ...cloudData },
                draggable: false,
            },
            {
                id: 'core',
                type: 'core',
                position: { x: coreX, y: coreY },
                data: { label: 'Skyhook Platform' },
                draggable: false,
            },
            {
                id: 'vcs',
                type: 'tool',
                position: { x: toolsX, y: coreY + 10 }, // Align with 1st tab
                data: { ...vcsData, category: 'Version Control' },
                draggable: false,
            },
            {
                id: 'ci',
                type: 'tool',
                position: { x: toolsX, y: coreY + 120 }, // Align with 2nd tab
                data: { ...ciData, category: 'CI/CD' },
                draggable: false,
            },
            {
                id: 'observability',
                type: 'tool',
                position: { x: toolsX, y: coreY + 230 }, // Align with 3rd tab
                data: { ...obsData, category: 'Observability' },
                draggable: false,
            },
            {
                id: 'registry',
                type: 'tool',
                position: { x: toolsX, y: coreY + 340 }, // Align with 4th tab
                data: { ...regData, category: 'Registry' },
                draggable: false,
            },
        ];
    }, [selectedCloud, selectedTools]);

    // We don't really need visible edges for the puzzle look, but we keep them for structure
    // We'll style them to be invisible
    const generateEdges = useCallback(() => {
        return [
            { id: 'e1', source: 'cloud', target: 'core', type: 'smoothstep', style: { opacity: 0 } },
            { id: 'e2', source: 'core', sourceHandle: 'h1', target: 'vcs', type: 'smoothstep', style: { opacity: 0 } },
            { id: 'e3', source: 'core', sourceHandle: 'h2', target: 'ci', type: 'smoothstep', style: { opacity: 0 } },
            { id: 'e4', source: 'core', sourceHandle: 'h3', target: 'observability', type: 'smoothstep', style: { opacity: 0 } },
            { id: 'e5', source: 'core', sourceHandle: 'h4', target: 'registry', type: 'smoothstep', style: { opacity: 0 } },
        ];
    }, []);

    const [nodes, setNodes, onNodesChange] = useNodesState(generateNodes());
    const [edges, setEdges, onEdgesChange] = useEdgesState(generateEdges());

    React.useEffect(() => {
        setNodes(generateNodes());
        setEdges(generateEdges());
    }, [selectedCloud, selectedTools, generateNodes, generateEdges, setNodes, setEdges]);

    const handleToolSelect = (category, id) => {
        if (category === 'cloud') {
            setSelectedCloud(id);
        } else {
            setSelectedTools(prev => ({ ...prev, [category]: id }));
        }
    };

    return (
        <div className="architecture-playground">
            <div className="playground-sidebar">
                <h3>Assemble Your Stack</h3>
                <p className="sidebar-subtitle">Select pieces to complete your platform puzzle</p>

                {Object.entries(toolOptions).map(([category, items]) => (
                    <div key={category} className="tool-group">
                        <div className="tool-group-label">{category.toUpperCase()}</div>
                        <div className="tool-selector">
                            {items.map(item => (
                                <button
                                    key={item.id}
                                    className={`tool-option ${(category === 'cloud' ? selectedCloud === item.id : selectedTools[category] === item.id)
                                        ? 'selected' : ''
                                        }`}
                                    onClick={() => handleToolSelect(category, item.id)}
                                    style={{
                                        '--tool-color': item.color,
                                        borderColor: (category === 'cloud' ? selectedCloud === item.id : selectedTools[category] === item.id)
                                            ? item.color : 'transparent'
                                    }}
                                >
                                    <span className="tool-option-icon">{item.icon}</span>
                                    <span className="tool-option-label">{item.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <div className="playground-canvas puzzle-canvas">
                <ReactFlow
                    nodes={nodes}
                    edges={edges}
                    onNodesChange={onNodesChange}
                    onEdgesChange={onEdgesChange}
                    nodeTypes={nodeTypes}
                    fitView
                    attributionPosition="bottom-left"
                    panOnDrag={false}
                    zoomOnScroll={false}
                    preventScrolling={false}
                    nodesDraggable={false}
                >
                    <Background color="#f1f5f9" gap={20} size={1} />
                    {/* <Controls /> */}
                </ReactFlow>
            </div>

            <style jsx global>{`
                .puzzle-canvas .react-flow__renderer {
                    background: #f8fafc;
                    border-radius: 1rem;
                }
                
                .puzzle-content {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    height: 100%;
                    color: white;
                    font-family: 'Inter', sans-serif;
                    pointer-events: none; /* Let clicks pass through if needed, though we use sidebar */
                }

                .start-content {
                    flex-direction: column;
                    gap: 0.5rem;
                    padding-right: 15px; /* Offset for tab */
                }

                .puzzle-icon {
                    font-size: 2rem;
                }

                .puzzle-label {
                    font-weight: 600;
                    font-size: 1rem;
                    text-shadow: 0 1px 2px rgba(0,0,0,0.1);
                }

                .core-content {
                    flex-direction: column;
                    gap: 1rem;
                    padding-left: 15px; /* Offset for slot */
                }

                .core-logo-circle {
                    width: 60px;
                    height: 60px;
                    background: rgba(255,255,255,0.2);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 2rem;
                    font-weight: 800;
                    border: 2px solid rgba(255,255,255,0.4);
                }

                .core-text {
                    text-align: center;
                }

                .core-title {
                    display: block;
                    font-size: 1.5rem;
                    font-weight: 700;
                    margin-bottom: 0.25rem;
                }

                .core-subtitle {
                    display: block;
                    font-size: 0.875rem;
                    opacity: 0.8;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                }

                .end-content {
                    justify-content: flex-start;
                    padding-left: 30px; /* Offset for slot */
                    gap: 1rem;
                }

                .end-content .puzzle-icon {
                    font-size: 1.5rem;
                }

                .puzzle-info {
                    display: flex;
                    flex-direction: column;
                }

                .puzzle-category {
                    font-size: 0.7rem;
                    opacity: 0.8;
                    text-transform: uppercase;
                }
            `}</style>
        </div>
    );
};

export default ArchitecturePlayground;
