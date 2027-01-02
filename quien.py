import json,re
s=open('pocas.py').read(); exec(s[:s.index('P = json.load')].replace('sys.argv[1], sys.argv[2]',"'x','salida'"))
T=['File:Summer Solstice Sunrise over Stonehenge 2005.jpg','File:Revolução dos Cravos.jpg','File:Stachelbeeren.jpg','File:Nashi pear.jpg']
J=api('commons.wikimedia.org',titles='|'.join(T),prop='imageinfo|revisions',iiprop='user|extmetadata',rvprop='content',rvslots='main')
json.dump(J,open('salida/quien.json','w'),ensure_ascii=False)
