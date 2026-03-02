
import React, { useMemo } from 'react';
import { Image, View, Text, StyleSheet } from 'react-native';
import Svg, { Circle, Line } from 'react-native-svg';
import FontAwesome from 'react-native-vector-icons/FontAwesome';


const Speedometer = ({ size = 110, progress = 70, type = 'N', name, show, headertitle, speed, iconsym, upAndDownLink }) => {
    const strokeWidth = 12;
    const radius = 40;
    const circumference = 2 * Math.PI * radius;
    const arcLength = (progress / 100) * circumference;
    const dashOffset = circumference - arcLength;

    const fillColor = ['#f3f3f1', '#1276D3'];
    const getImageSource = () => {
        const t = (type || '').toUpperCase();
        switch (t) {
            case 'S':
                return '#6BDF6A';
            case 'M':
                return '#4D7ECC';
            case 'L':
                return '#6B63E0';
            case 'P':
            case 'N':
                return '#f3f3f1';
            default:
                return 'f3f3f1';
        }
    };
    const dynamicContainerStyle = {
        width: upAndDownLink ? '100%' : '48%',
    };


    const lines = [
        { angle: 168 }, { angle: 188 }, { angle: 208 }, { angle: 228 },
        { angle: 248 }, { angle: 268 }, { angle: 288 }, { angle: 309 },
        { angle: 330 }, { angle: 353 }, { angle: 375 },
    ];

    const allSections = [
        { color: "rgb(107, 223, 106)", start: 30, end: 58 },
        { color: "rgb(77, 126, 204)", start: 34, end: 68 },
        { color: "rgb(107, 223, 106)", start: 30, end: 58 },
        { color: "rgb(107, 99, 224)", start: -1.5, end: 15.3 },
    ];

    const filteredSections = useMemo(() => {
        if (type.toUpperCase() === "N") return [];
        if (type.toUpperCase() === "S") return [allSections[0]];
        if (type.toUpperCase() === "M") return allSections.slice(0, 3);
        return allSections;
    }, [type]);

    return (
        <View style={[styles.container, dynamicContainerStyle, name === "DownLink" ? styles.rightmargin : styles.leftmargin]}>
            {show && (<View style={styles.labelRow}>
                <Text style={styles.topContainerLabel}>{headertitle}</Text>

                <View style={styles.badge}>
                    <Text style={styles.badgeText}>{speed}</Text>
                </View>
            </View>)}


            <View style={{ flex: 1 }}>
                <View style={{ alignItems: 'center', justifyContent: 'center', bottom: -15 }}>
                    <Svg width={size} height="140" viewBox="0 0 100 100">
                        <Circle
                            cx="50"
                            cy="50"
                            r={radius}
                            stroke={fillColor[0]}
                            strokeWidth={strokeWidth}
                            fill="none"
                            strokeDasharray={circumference}
                            strokeDashoffset={dashOffset}
                            strokeLinecap="butt"
                            transform="rotate(145, 50, 50)"
                        />

                        {filteredSections.map((section, index) => {
                            const sectionEnd = Math.min(progress, section.end);
                            const sectionCircumference = (sectionEnd - section.start) / 70 * circumference;
                            const sectionOffset = circumference - (sectionEnd / 70 * circumference);

                            return (
                                <Circle
                                    key={index}
                                    cx="50"
                                    cy="50"
                                    r={radius}
                                    stroke={section.color}
                                    strokeWidth={strokeWidth}
                                    fill="none"
                                    strokeDasharray={`${sectionCircumference}, ${circumference}`}
                                    strokeDashoffset={sectionOffset}
                                    strokeLinecap="butt"
                                    transform="rotate(145, 50, 50)"
                                />
                            );
                        })}

                        {lines.map(({ angle }, index) => {
                            const innerRadius = radius - strokeWidth / 2;
                            const outerRadius = innerRadius + 12;

                            const x1 = 50 + innerRadius * Math.cos((angle * Math.PI) / 180);
                            const y1 = 50 + innerRadius * Math.sin((angle * Math.PI) / 180);
                            const x2 = 50 + outerRadius * Math.cos((angle * Math.PI) / 180);
                            const y2 = 50 + outerRadius * Math.sin((angle * Math.PI) / 180);

                            return (
                                <Line
                                    key={index}
                                    x1={x1}
                                    y1={y1}
                                    x2={x2}
                                    y2={y2}
                                    stroke="#f0efe9"
                                    strokeWidth="1"
                                    strokeLinecap="butt"
                                />
                            );
                        })}
                    </Svg>

                    <Text style={[styles.label, styles.nLabel, { color: type.toUpperCase() === "N" ? "white" : "#8F8F91" }]}>N</Text>
                    <Text style={[styles.label, styles.leftLabel, { color: type.toUpperCase() === "S" ? "white" : "#8F8F91" }]}>S</Text>
                    <Text style={[styles.label, styles.topLabel, { color: type.toUpperCase() === "M" ? "white" : "#8F8F91" }]}>M</Text>
                    <Text style={[styles.label, styles.rightLabel, { color: type.toUpperCase() === "L" ? "white" : "#8F8F91" }]}>L</Text>

                    <View style={styles.textContainer}>
                        <FontAwesome style={styles.iconImage} name={iconsym} size={25} color={getImageSource(type)} />



                        <Text style={[styles.labelP, { color: "white", fontSize: 12 }]}>
                            {type.toUpperCase() === "S" ? "Small" : type.toUpperCase() === "M" ? "Medium" : type.toUpperCase() === "L" ? "Large" : type.toUpperCase() === "N"}
                        </Text>

                    </View>
                </View>
            </View>
        </View>
    );
};

const qosprofiles = ({ downLink, upLink = "L", headerShow = true }) => {
    return (
        <View style={styles.appContainer}>
            <Speedometer name="DownLink" type={downLink} show={headerShow} />
            <Speedometer name="UpLink" type={upLink} show={headerShow} />

        </View>
    );
};
const QoSDownlinkProfile = ({ downLink, headerShow, header, speed, icon, upAndDownLink }) => {
    return (
        <View style={styles.appContainer}>
            <Speedometer name="DownLink" type={downLink} show={headerShow} headertitle={header} speed={speed} iconsym={icon} upAndDownLink={upAndDownLink} />


        </View>
    );
};
const QoSUplinkProfile = ({ upLink, headerShow, header, speed, icon, upAndDownLink }) => {
    return (
        <View style={styles.appContainer}>
            <Speedometer name="UpLink" type={upLink} show={headerShow} headertitle={header} speed={speed} iconsym={icon} upAndDownLink={upAndDownLink} />


        </View>
    );
};

const styles = StyleSheet.create({
    appContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',

        width: '100%',
        height: 160,
        flexWrap: 'wrap',
    },
    container: {
        alignItems: 'center',
        padding: 10,
        backgroundColor: 'transparent',
        borderRadius: 10,
        shadowColor: '#000',
        shadowRadius: 5,
        elevation: 3,

        flexGrow: 1,
        flexShrink: 1,
        flexBasis: 0,
        height: "auto",
    },

    topContainerLabel: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#000',
        textAlign: 'center',
        marginBottom: 0,
        marginTop: 0
    },

    textContainer: {
        position: 'absolute',
        bottom: 20,
        alignItems: 'center',
    },
    labelRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',


    },

    topContainerLabel: {
        fontSize: 14,
        fontWeight: '500',
        color: '#2e3432',

    },

    badge: {
        backgroundColor: '#3e5341',
        borderRadius: 999,
        paddingVertical: 2,
        marginLeft: 4,
        paddingHorizontal: 10,
    },

    badgeText: {
        color: 'white',
        fontSize: 13,
        fontWeight: '500',
    },

    icon: {
        fontSize: 32,
        bottom: 50
    },
    iconImage: {
        // width: 24,
        // height: 24,
        // marginRight: 8,
        bottom: 45
    },
    label: {
        fontSize: 11,
        fontWeight: 'bold',
        position: 'absolute',
    },
    labelP: {
        justifyContent: 'center',
        width: 100,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#333',
        position: 'absolute',
        bottom: 25
    },
    leftLabel: {
        left: 10,
        top: 16,
    },
    nLabel: {
        left: -3,
        top: 90,
    },
    topLabel: {
        top: 10,
        left: '78%',
    },
    rightLabel: {
        right: -3,
        top: 90,
    },
    leftmargin: {
        marginLeft: 5
    },
    rightmargin: {
        marginRight: 5

    },
});
module.exports = {
    qosprofiles, QoSDownlinkProfile, QoSUplinkProfile
};
