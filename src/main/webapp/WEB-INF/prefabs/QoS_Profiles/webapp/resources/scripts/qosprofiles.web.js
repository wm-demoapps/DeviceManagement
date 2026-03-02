import React, { useMemo } from 'react';
import { FaBolt } from 'react-icons/fa';


const Speedometer = ({
    size = 110,
    progress = 70,
    type = 'N',
    name,
    show,
    headertitle,
    speed,
    iconsym = 'tachometer',
}) => {
    const strokeWidth = 12;
    const radius = 40;
    const circumference = 2 * Math.PI * radius;
    const arcLength = (progress / 100) * circumference;
    const dashOffset = circumference - arcLength;

    const getColor = () => {
        switch (type.toUpperCase()) {
            case 'S': return '#B1EC6F';
            case 'M': return '#64b566';
            case 'L': return '#006D5B';
            default: return '#f3f3f1';
        }
    };

    const lines = [168, 188, 208, 228, 248, 268, 288, 309, 330, 353, 375];

    const allSections = [
        { color: "rgba(177, 236, 111, 1)", start: 30, end: 58 },
        { color: "rgba(100, 181, 102, 1)", start: 34, end: 68 },
        { color: "rgba(177, 236, 111, 1)", start: 30, end: 58 },
        { color: "rgba(0, 109, 91, 1)", start: -1.5, end: 15.3 },
    ];

    const filteredSections = useMemo(() => {
        const t = type.toUpperCase();
        if (t === "N") return [];
        if (t === "S") return [allSections[0]];
        if (t === "M") return allSections.slice(0, 3);
        return allSections;
    }, [type]);

    const renderLines = () =>
        lines.map((angle, index) => {
            const innerRadius = radius - strokeWidth / 2;
            const outerRadius = innerRadius + 12;
            const rad = (angle * Math.PI) / 180;

            const x1 = 50 + innerRadius * Math.cos(rad);
            const y1 = 50 + innerRadius * Math.sin(rad);
            const x2 = 50 + outerRadius * Math.cos(rad);
            const y2 = 50 + outerRadius * Math.sin(rad);

            return (
                <line
                    key={index}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="#f0efe9"
                    strokeWidth="1"
                />
            );
        });

    return (
        <div style={{ ...styles.container, ...(name === "DownLink" ? styles.rightmargin : styles.leftmargin) }}>
            {show && (
                <div style={styles.labelRow}>
                    <div style={styles.topContainerLabel}>{headertitle}</div>
                    <div style={styles.badge}>
                        <span style={styles.badgeText}>{speed}</span>
                    </div>
                </div>
            )}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', height: 140 }}>
                <div style={{ width: 120 }}>
                    <svg width={size} height="140" viewBox="0 0 100 100">
                        <circle
                            cx="50"
                            cy="50"
                            r={radius}
                            stroke="#f3f3f1"
                            strokeWidth={strokeWidth}
                            fill="none"
                            strokeDasharray={circumference}
                            strokeDashoffset={dashOffset}
                            transform="rotate(145 50 50)"
                        />
                        {filteredSections.map((section, i) => {
                            const sectionEnd = Math.min(progress, section.end);
                            const sectionCircumference = (sectionEnd - section.start) / 70 * circumference;
                            const sectionOffset = circumference - (sectionEnd / 70 * circumference);
                            return (
                                <circle
                                    key={i}
                                    cx="50"
                                    cy="50"
                                    r={radius}
                                    stroke={section.color}
                                    strokeWidth={strokeWidth}
                                    fill="none"
                                    strokeDasharray={`${sectionCircumference}, ${circumference}`}
                                    strokeDashoffset={sectionOffset}
                                    transform="rotate(145 50 50)"
                                />
                            );
                        })}
                        {renderLines()}
                    </svg>

                    <div style={{ ...styles.label, ...styles.nLabel, color: type === "N" ? "#8f8f91" : "#8f8f91" }}>N</div>
                    <div style={{ ...styles.label, ...styles.leftLabel, color: type === "S" ? "#8f8f91" : "#8f8f91" }}>S</div>
                    <div style={{ ...styles.label, ...styles.topLabel, color: type === "M" ? "#8f8f91" : "#8f8f91" }}>M</div>
                    <div style={{ ...styles.label, ...styles.rightLabel, color: type === "L" ? "#8f8f91" : "#8f8f91" }}>L</div>

                    <div style={styles.textContainer}>
                        <div>
                            <FaBolt
                                style={styles.iconImage}
                                size={25}
                                color={getColor(type)}
                            />
                        </div>
                        <div style={styles.labelP}>
                            {type === "S" ? "Small" : type === "M" ? "Medium" : type === "L" ? "Large" : type}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const qosprofiles = ({ downLink, upLink = "L", headerShow = true }) => {
    return (
        <div style={styles.appContainer}>
            <Speedometer name="DownLink" type={downLink} show={headerShow} />
            <Speedometer name="UpLink" type={upLink} show={headerShow} />
        </div>
    );
};

const QoSDownlinkProfile = ({ downLink, headerShow, header, speed, icon }) => (
    <div style={styles.appContainer}>
        <Speedometer name="DownLink" type={downLink} show={headerShow} headertitle={header} speed={speed} iconsym={icon} />
    </div>
);

const QoSUplinkProfile = ({ upLink, headerShow, header, speed, icon }) => (
    <div style={styles.appContainer}>
        <Speedometer name="UpLink" type={upLink} show={headerShow} headertitle={header} speed={speed} iconsym={icon} />
    </div>
);



const styles = {
    appContainer: {

        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',

        width: '50%',
        minHeight: 160,
        flexWrap: 'wrap',
    },
    container: {
        alignItems: 'center',
        padding: 10,
        backgroundColor: 'transparent',
        borderRadius: 10,
        justifyContent: 'center',
        boxShadow: '0 2px 5px #000',
        width: 'fit-content',
        flexGrow: 1,
        flexShrink: 1,
        flexBasis: 0,
        height: "auto",
    },
    labelRow: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        marginBottom: 10,
    },
    topContainerLabel: {
        fontSize: 14,
        fontWeight: 500,
        color: '#000',
    },
    badge: {
        backgroundColor: '#3e5341',
        borderRadius: 999,
        padding: '2px 10px',
        marginLeft: 4,
    },
    badgeText: {
        color: 'white',
        fontSize: 13,
        fontWeight: 500,
    },
    textContainer: {
        position: 'absolute',
        bottom: 20,
        textAlign: 'center',
    },
    iconImage: {
        position: 'relative',
        bottom: 40,
        left: 40,
        marginLeft: 6

    },

    label: {
        fontSize: 11,
        fontWeight: 'bold',
        position: 'absolute',
    },
    labelP: {
        width: '100%',
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#8f8f91',
        position: 'absolute',
        bottom: 25,
        left: 35
    },
    leftLabel: {
        left: 0,
        top: 18,
    },
    nLabel: {
        left: 0,
        top: 90,
    },
    topLabel: {
        top: 18,
        right: 6
    },
    rightLabel: {
        right: 6,
        top: 90,
    },
    leftmargin: {
        marginLeft: 5,
    },
    rightmargin: {
        marginRight: 5,
    },
};


module.exports = {
    qosprofiles, QoSDownlinkProfile, QoSUplinkProfile
};
