ながれぼしナビ(Android 版)の「暗い場所をさがす」で使う場所のデータ
================================================================

このフォルダのデータは、OpenStreetMap のデータから作ったものです。

  © OpenStreetMap contributors
  Open Database License (ODbL) 1.0  https://opendatacommons.org/licenses/odbl/1-0/
  著作権とライセンス                https://www.openstreetmap.org/copyright

このデータベースも ODbL 1.0 で提供します。

もとにしたデータ
  Geofabrik GmbH が配布している日本の抜き出し(https://download.geofabrik.de/asia/japan.html)
  ファイル  japan-261207.osm.pbf
  時刻      2026-12-07T21:21:35Z(osmosis_replication_timestamp)

ファイル
  places_jp.geojson.gz  場所の一覧(GeoJSON。gzip で圧縮)。properties は
                          name      名前(name:ja、なければ name)
                          category  種類(campground・nationalPark・beach・park、なし は none)
                          flags     名前に「展望」が入る(tenbou)・「道の駅」が入る(michinoeki)
                          locality  名前が「展望台」「公園」のように種類だけのときに添えた市町村名
                          osm       OpenStreetMap での番号(node/123 など)
  places_jp.bin         アプリに入れているファイル(同じ中身。形は下の「ファイルの形」)
  starspots_osm.json    定番の星空スポット(アプリが持つ 73 か所)の場所を、OpenStreetMap の名前で確かめた結果
                        (見つかった場所の位置・名前・番号)

場所の数  7997 か所(キャンプ場 1204・国立・国定公園 24・海岸 423・公園 4591・
          種類なし 1755。うち名前に「展望」が入るもの 890・「道の駅」が入るもの 949)

作り方
  1. 名前(name:ja、なければ name)のあるもののうち、次のものを取り出す
       キャンプ場        tourism=camp_site・caravan_site
       国立・国定公園    boundary=national_park・protected_area で、名前が「国立公園」「国定公園」で終わるもの
                         (5km² 以上の区域ごとに、区域の内側の点を1つずつ。5km² 以上の区域がなければ、
                          いちばん大きい区域の点を1つ。label の点があれば、それも)
       海岸              natural=beach
       公園              leisure=park
       名前に「展望」「道の駅」が入るもの(種類がなくても)
     道路・線路・停留所(highway・railway・public_transport・amenity=bus_station)、路線(type=route)、
     行政の境界(boundary=administrative)、地名(place)、ロープウェイ・リフト(aerialway)、
     道しるべ(information=guidepost・route_marker)は使わない。ただし道の駅・サービスエリアなどの施設
     (highway=services・rest_area)は使う
  2. 位置は、点(node)ならその位置、線や面(way・relation)なら面の中に入る代表点
  3. 名前が「展望台」「展望所」「展望広場」「公園」「キャンプ場」「駐車場」だけのものに、
     市町村の境界(admin_level=7)の名前を添える
  4. アプリの空の暗さの推定(衛星の夜間光と環境省「星空観察」の実測から作った格子データ)で、
     陸の上にあり、夜空が 20.25 等級(mag/arcsec²)以上に暗いと推定される場所だけを残す
  5. 名前・種類・旗が同じで 0.4km 未満に重なるものは1つにする(点を残し、なければ番号の小さいもの)
  6. 位置は 100 万分の 1 度に丸める

ファイルの形(places_jp.bin。すべてリトルエンディアン)
  見出し 64 バイト: "PLCX"・版 u16(1)・旗 u16(0)・場所の数 u32・区画の数 u32・データの時刻 i64(1970年からの秒)・
    暗さの格子データの SHA-256(32 バイト)・展開した大きさ u32・圧縮した大きさ u32
  そのあとに zlib の見出しのない DEFLATE で圧縮した、区画の表(u32 番号・u32 最初の場所・u32 数。
    北緯20度・東経120度から 0.1 度ごとの区画で、番号 = 行 × 1000 + 列)と、場所の並び(i32 緯度×10⁶・i32 経度×10⁶・
    u8 種類・u8 旗・u8 OSM の種類(0 node・1 way・2 relation)・i64 OSM の番号・u16 + UTF-8 の名前・u16 + UTF-8 の市町村名)

SHA-256
  places_jp.bin         c0ae928de33008aa6e09c0f9d342fca826e20ca4a01a14e7ea748b07fba932d5
  places_jp.geojson.gz  592061ae7343a34ee46c27d531d4b41aecfc3fc10d4eb48654f529dbe3d46627
  starspots_osm.json    6c74bf7f2d9afec0a048ae9788581bf20ade2d4781ccdd85b5168f321bee6e2c

公開している場所  https://novarbs.github.io/nagareboshi-navi/data/osm/
連絡先            https://github.com/novarbs/nagareboshi-navi/issues(GitHub の Issue)
