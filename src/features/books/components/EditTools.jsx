import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
} from 'react-native';
import Pdf from 'react-native-pdf';
import Svg, { Path, Text as SvgText } from 'react-native-svg';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { saveAnnotations } from '../../../utils/editPdf';

const BASE = 1000;

export const TOOLS = [
  { id: 'draw', icon: 'brush', label: 'Draw' },
  { id: 'highlight', icon: 'border-color', label: 'Highlight' },
  { id: 'text', icon: 'text-fields', label: 'Text' },
];

export function ToolBar({ buttons, active, colors }) {
  return (
    <View style={[styles.toolbar, { borderTopColor: colors.title + '22' }]}>
      {buttons.map(b => {
        const color = active === b.id ? colors.primary : colors.title;
        return (
          <Pressable key={b.id} onPress={b.onPress} style={styles.btn}>
            <Icon name={b.icon} size={26} color={color} />
            <Text style={{ color, fontSize: 12 }}>{b.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export default function PdfAnnotator({
  uri,
  page,
  initialTool,
  colors,
  onDone,
}) {
  const [tool, setTool] = useState(initialTool);
  const [items, setItems] = useState([]);
  const [current, setCurrent] = useState(null);
  const [text, setText] = useState('');
  const [area, setArea] = useState(null);
  const [ratio, setRatio] = useState(null);
  const [saving, setSaving] = useState(false);

  let box = { width: '100%', height: '100%' };
  if (area && ratio) {
    const width = Math.min(area.width, area.height * ratio);
    box = { width, height: width / ratio };
  }

  const point = e => {
    const k = BASE / box.width;
    return {
      x: e.nativeEvent.locationX * k,
      y: e.nativeEvent.locationY * k,
    };
  };

  const start = e => {
    const { x, y } = point(e);
    if (tool === 'text') {
      if (text.trim()) {
        setItems(list => [...list, { type: 'text', text, x, y }]);
        setText('');
      }
      return;
    }
    setCurrent({ type: tool, d: `M ${x} ${y} L ${x} ${y}` });
  };

  const move = e => {
    const { x, y } = point(e);
    setCurrent(c => c && { ...c, d: `${c.d} L ${x} ${y}` });
  };

  const end = () => {
    if (current) setItems(list => [...list, current]);
    setCurrent(null);
  };

  const save = async () => {
    if (saving) return;
    if (!items.length) return onDone(uri);
    setSaving(true);
    try {
      onDone(await saveAnnotations(uri, page, items, BASE));
    } catch (e) {
      console.log('save error:', e);
      Alert.alert('Save failed', String(e.message ?? e));
      setSaving(false);
    }
  };

  const buttons = [
    ...TOOLS.map(t => ({ ...t, onPress: () => setTool(t.id) })),
    {
      id: 'undo',
      icon: 'undo',
      label: 'Undo',
      onPress: () => setItems(list => list.slice(0, -1)),
    },
    {
      id: 'cancel',
      icon: 'close',
      label: 'Cancel',
      onPress: () => onDone(uri),
    },
    {
      id: 'save',
      icon: 'check',
      label: saving ? '...' : 'Save',
      onPress: save,
    },
  ];

  return (
    <View style={styles.flex}>
      {tool === 'text' && (
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Type, then tap on the page"
          placeholderTextColor={colors.title}
          style={[
            styles.input,
            { color: colors.title, borderColor: colors.title },
          ]}
        />
      )}

      <View style={styles.area} onLayout={e => setArea(e.nativeEvent.layout)}>
        <View style={box}>
          <Pdf
            source={{ uri, cache: false }}
            page={page}
            singlePage
            fitPolicy={2}
            spacing={0}
            onLoadComplete={(n, path, size) =>
              setRatio(size.width / size.height)
            }
            style={styles.flex}
          />
          {ratio && (
            <View
              style={StyleSheet.absoluteFill}
              onStartShouldSetResponder={() => true}
              onResponderTerminationRequest={() => false}
              onResponderGrant={start}
              onResponderMove={move}
              onResponderRelease={end}
            >
              <View style={StyleSheet.absoluteFill} pointerEvents="none">
                <Svg
                  width="100%"
                  height="100%"
                  viewBox={`0 0 ${BASE} ${BASE / ratio}`}
                >
                  {[...items, current].filter(Boolean).map((item, i) =>
                    item.type === 'text' ? (
                      <SvgText
                        key={i}
                        x={item.x}
                        y={item.y}
                        fontSize={40}
                        fill="black"
                      >
                        {item.text}
                      </SvgText>
                    ) : (
                      <Path
                        key={i}
                        d={item.d}
                        fill="none"
                        stroke={item.type === 'highlight' ? '#FFE600' : 'red'}
                        strokeWidth={item.type === 'highlight' ? 40 : 8}
                        strokeOpacity={item.type === 'highlight' ? 0.4 : 1}
                        strokeLinecap="round"
                      />
                    ),
                  )}
                </Svg>
              </View>
            </View>
          )}
        </View>
      </View>

      <ToolBar buttons={buttons} active={tool} colors={colors} />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  area: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    marginHorizontal: 12,
    paddingHorizontal: 12,
  },
  toolbar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    borderTopWidth: 1,
  },
  btn: { alignItems: 'center', paddingHorizontal: 6, gap: 2 },
});
